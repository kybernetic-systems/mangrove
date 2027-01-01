//! Which constraints SQLite enforces on every statement, and which it can be made to skip,
//! in rusqlite's bundled build. Each step prints what SQLite did, so the output can be compared
//! with what was recorded.

use std::sync::{Arc, Mutex};

use rusqlite::config::DbConfig;
use rusqlite::session::{ConflictAction, ConflictType, Session};
use rusqlite::types::Value;
use rusqlite::Connection;

/// Runs one or more statements, and prints "ok" or the error SQLite gave.
fn run(db: &Connection, sql: &str) {
    match db.execute_batch(sql) {
        Ok(()) => println!("   ok"),
        Err(error) => println!("   error: {error}"),
    }
}

/// Prints the single value a query returns.
fn show(db: &Connection, label: &str, sql: &str) {
    let value = db
        .query_row(sql, [], |row| row.get::<_, Value>(0))
        .map(|value| match value {
            Value::Null => "NULL".to_string(),
            Value::Integer(number) => number.to_string(),
            Value::Real(number) => number.to_string(),
            Value::Text(text) => text,
            Value::Blob(bytes) => format!("{} bytes", bytes.len()),
        })
        .unwrap_or_else(|error| format!("error: {error}"));
    println!("   {label}: {value}");
}

fn step(title: &str) {
    println!("{title}");
}

fn main() -> rusqlite::Result<()> {
    let db = Connection::open_in_memory()?;

    step("0. The build and the connection's defaults:");
    show(&db, "SQLite", "SELECT sqlite_version()");
    show(
        &db,
        "foreign-key compile option",
        "SELECT coalesce(group_concat(compile_options), 'none') FROM pragma_compile_options \
         WHERE compile_options LIKE 'DEFAULT_FOREIGN_KEYS%'",
    );
    show(
        &db,
        "foreign_keys",
        "SELECT foreign_keys FROM pragma_foreign_keys",
    );
    println!(
        "   defensive: {}",
        db.db_config(DbConfig::SQLITE_DBCONFIG_DEFENSIVE)?
    );

    db.execute_batch(
        "CREATE TABLE parent (id INTEGER PRIMARY KEY);
         CREATE TABLE item (
           id INTEGER PRIMARY KEY,
           parent INTEGER REFERENCES parent (id),
           amount INTEGER CHECK (amount > 0),
           code TEXT UNIQUE,
           name TEXT NOT NULL
         );",
    )?;

    step("1. A broken foreign key, with the default settings:");
    run(&db, "INSERT INTO item VALUES (1, 99, 1, 'a', 'x')");
    step("2. A broken foreign key, with foreign keys turned off:");
    run(
        &db,
        "PRAGMA foreign_keys = OFF; INSERT INTO item VALUES (1, 99, 1, 'a', 'x')",
    );
    show(
        &db,
        "broken foreign keys found by foreign_key_check",
        "SELECT count(*) FROM pragma_foreign_key_check",
    );

    step("3. A broken CHECK:");
    run(&db, "INSERT INTO item VALUES (2, NULL, -1, 'b', 'x')");
    step("4. A broken CHECK, with ignore_check_constraints on:");
    run(
        &db,
        "PRAGMA ignore_check_constraints = ON; INSERT INTO item VALUES (3, NULL, -1, 'c', 'x')",
    );

    step("5. A duplicate primary key, with ignore_check_constraints still on:");
    run(&db, "INSERT INTO item VALUES (1, NULL, 1, 'd', 'x')");
    step("6. A duplicate UNIQUE value:");
    run(&db, "INSERT INTO item VALUES (4, NULL, 1, 'a', 'x')");
    step("7. A NULL in a NOT NULL column:");
    run(&db, "INSERT INTO item VALUES (5, NULL, 1, 'e', NULL)");
    step("8. An UPDATE that would duplicate a UNIQUE value:");
    run(&db, "UPDATE item SET code = 'a' WHERE id = 3");
    show(&db, "rows stored", "SELECT count(*) FROM item");

    step("8b. UPDATEs that would duplicate a primary key, or store a NULL:");
    run(&db, "UPDATE item SET id = 1 WHERE id = 3");
    run(&db, "UPDATE item SET name = NULL WHERE id = 3");
    step("8c. An upsert whose insert would duplicate a UNIQUE value updates the existing row instead:");
    run(&db, "INSERT INTO item VALUES (7, NULL, 1, 'a', 'w') ON CONFLICT (code) DO UPDATE SET name = 'upserted'");
    show(
        &db,
        "rows with code a",
        "SELECT group_concat(id || ':' || name) FROM item WHERE code = 'a'",
    );
    step("8d. UPDATE OR REPLACE that would duplicate a UNIQUE value deletes the row it clashes with:");
    run(&db, "INSERT INTO item VALUES (8, NULL, 1, 'h', 'v'); UPDATE OR REPLACE item SET code = 'h' WHERE id = 3");
    show(
        &db,
        "ids and codes",
        "SELECT group_concat(id || ':' || code, ',') FROM (SELECT * FROM item ORDER BY id)",
    );

    step("9. INSERT OR IGNORE with a duplicate primary key:");
    run(
        &db,
        "INSERT OR IGNORE INTO item VALUES (1, NULL, 1, 'f', 'y')",
    );
    show(
        &db,
        "names with id 1",
        "SELECT group_concat(name) FROM item WHERE id = 1",
    );
    step("10. INSERT OR REPLACE with a duplicate UNIQUE value:");
    run(
        &db,
        "INSERT OR REPLACE INTO item VALUES (6, NULL, 1, 'a', 'z')",
    );
    show(
        &db,
        "ids and codes",
        "SELECT group_concat(id || ':' || code, ',') FROM (SELECT * FROM item ORDER BY id)",
    );
    step("11. A NULL in a NOT NULL ON CONFLICT REPLACE column with a default:");
    run(
        &db,
        "CREATE TABLE defaulted (id INTEGER PRIMARY KEY, name TEXT NOT NULL ON CONFLICT REPLACE DEFAULT 'unnamed');
         INSERT INTO defaulted VALUES (1, NULL);",
    );
    show(&db, "name stored", "SELECT name FROM defaulted");
    step("12. The same without a default:");
    run(
        &db,
        "CREATE TABLE undefaulted (id INTEGER PRIMARY KEY, name TEXT NOT NULL ON CONFLICT REPLACE);
         INSERT INTO undefaulted VALUES (1, NULL);",
    );

    step("13. Two NULL keys in a rowid table with a TEXT PRIMARY KEY:");
    run(
        &db,
        "CREATE TABLE keyed (id TEXT PRIMARY KEY); INSERT INTO keyed VALUES (NULL), (NULL);",
    );
    show(&db, "rows stored", "SELECT count(*) FROM keyed");
    step("14. A NULL key in a WITHOUT ROWID table:");
    run(&db, "CREATE TABLE unkeyed (id TEXT PRIMARY KEY) WITHOUT ROWID; INSERT INTO unkeyed VALUES (NULL);");
    step("15. A NULL key in a STRICT rowid table:");
    run(
        &db,
        "CREATE TABLE strict (id TEXT PRIMARY KEY) STRICT; INSERT INTO strict VALUES (NULL);",
    );

    step("15b. A duplicate key in a WITHOUT ROWID table, and in a STRICT table:");
    run(&db, "CREATE TABLE wr (id BLOB PRIMARY KEY) WITHOUT ROWID; INSERT INTO wr VALUES (x'01'), (x'01');");
    run(&db, "INSERT INTO strict VALUES ('k'), ('k');");

    let schema_edit = "CREATE TABLE loose (name TEXT);
         INSERT INTO loose VALUES (NULL);
         PRAGMA writable_schema = ON;
         UPDATE sqlite_schema SET sql = 'CREATE TABLE loose (name TEXT NOT NULL)' WHERE name = 'loose';
         PRAGMA writable_schema = RESET;";
    step("16. Declaring NOT NULL over a stored NULL by editing the schema, with defensive mode as it starts:");
    run(&db, schema_edit);
    show(
        &db,
        "declaration",
        "SELECT sql FROM sqlite_schema WHERE name = 'loose'",
    );
    show(
        &db,
        "integrity_check",
        "SELECT group_concat(integrity_check, '; ') FROM pragma_integrity_check",
    );

    step("17. The same with defensive mode on:");
    let guarded = Connection::open_in_memory()?;
    guarded.set_db_config(DbConfig::SQLITE_DBCONFIG_DEFENSIVE, true)?;
    run(&guarded, schema_edit);
    show(
        &guarded,
        "declaration",
        "SELECT sql FROM sqlite_schema WHERE name = 'loose'",
    );

    step("18. Applying a changeset whose insert clashes with a local UNIQUE value:");
    for clause in ["", "ON CONFLICT REPLACE", "ON CONFLICT IGNORE"] {
        let schema = format!(
            "CREATE TABLE t (id INTEGER PRIMARY KEY, code TEXT UNIQUE {clause}, name TEXT);"
        );
        let found = apply_one(
            &schema,
            "",
            "INSERT INTO t VALUES (1, 'x', 'local');",
            "INSERT INTO t VALUES (2, 'x', 'remote');",
            false,
            "SELECT group_concat(id || ':' || name) FROM t",
        )?;
        println!("   UNIQUE {clause}: {found}");
    }

    step("19. Applying a changeset that breaks a foreign key, with foreign keys on, when the handler omits the conflict:");
    let found = apply_one(
        "CREATE TABLE p (id INTEGER PRIMARY KEY); CREATE TABLE c (id INTEGER PRIMARY KEY, p INTEGER REFERENCES p (id));",
        "",
        "",
        "PRAGMA foreign_keys = OFF; INSERT INTO c VALUES (1, 99);",
        false,
        "SELECT count(*) || ' row, ' || (SELECT count(*) FROM pragma_foreign_key_check) || ' broken' FROM c",
    )?;
    println!("   {found}");

    step("20. Applying a changeset whose insert duplicates a local primary key:");
    for (replace, name) in [(false, "omitted"), (true, "replaced")] {
        let found = apply_one(
            "CREATE TABLE t (id INTEGER PRIMARY KEY, name TEXT);",
            "",
            "INSERT INTO t VALUES (1, 'local');",
            "INSERT INTO t VALUES (1, 'remote');",
            replace,
            "SELECT group_concat(id || ':' || name) FROM t",
        )?;
        println!("   {name}: {found}");
    }

    step("21. Applying a changeset into a table whose trigger ignores a clashing insert:");
    let found = apply_one(
        "CREATE TABLE t (id INTEGER PRIMARY KEY, code TEXT UNIQUE, name TEXT);
         CREATE TRIGGER skip BEFORE INSERT ON t WHEN EXISTS (SELECT 1 FROM t WHERE code = NEW.code)
         BEGIN SELECT RAISE(IGNORE); END;",
        "",
        "INSERT INTO t VALUES (1, 'x', 'local');",
        "INSERT INTO t VALUES (2, 'x', 'remote');",
        false,
        "SELECT group_concat(id || ':' || name) FROM t",
    )?;
    println!("   {found}");

    step("22. Applying a changeset that deletes a parent whose local child cascades:");
    let found = apply_one(
        "CREATE TABLE p (id INTEGER PRIMARY KEY);
         CREATE TABLE c (id INTEGER PRIMARY KEY, p INTEGER REFERENCES p (id) ON DELETE CASCADE);
         INSERT INTO p VALUES (1);",
        "",
        "INSERT INTO c VALUES (10, 1);",
        "DELETE FROM p WHERE id = 1;",
        false,
        "SELECT (SELECT count(*) FROM p) || ' parents, ' || (SELECT count(*) FROM c) || ' children'",
    )?;
    println!("   {found}");

    step("23. Recording an insert whose primary key is NULL, in a rowid table:");
    let found = apply_one(
        "CREATE TABLE k (id TEXT PRIMARY KEY, v TEXT);",
        "",
        "",
        "INSERT INTO k VALUES (NULL, 'x');",
        false,
        "SELECT count(*) || ' rows' FROM k",
    )?;
    println!("   {found}");

    Ok(())
}

/// Sets up two databases with `schema`, runs `shared` on both and `local` on the target, records
/// `remote` on the source as a changeset, and applies it to the target, answering every conflict
/// with `REPLACE` when `replace` is true, and `OMIT` otherwise. Returns the size of the changeset, the conflicts reported, and what `query` finds.
fn apply_one(
    schema: &str,
    shared: &str,
    local: &str,
    remote: &str,
    replace: bool,
    query: &str,
) -> rusqlite::Result<String> {
    let source = Connection::open_in_memory()?;
    let target = Connection::open_in_memory()?;
    for db in [&source, &target] {
        db.execute_batch(schema)?;
        db.execute_batch(shared)?;
    }
    target.execute_batch(local)?;
    let mut session = Session::new(&source)?;
    session.attach::<&str>(None)?;
    source.execute_batch(remote)?;
    let mut changeset = Vec::new();
    session.changeset_strm(&mut changeset)?;
    let reported = Arc::new(Mutex::new(Vec::new()));
    let handler_reported = Arc::clone(&reported);
    let applied = target.apply_strm(
        &mut &changeset[..],
        None::<fn(&str) -> bool>,
        move |kind: ConflictType, _| {
            handler_reported.lock().unwrap().push(format!("{kind:?}"));
            if replace {
                ConflictAction::SQLITE_CHANGESET_REPLACE
            } else {
                ConflictAction::SQLITE_CHANGESET_OMIT
            }
        },
    );
    let found: String = target.query_row(query, [], |row| row.get(0))?;
    let reported = reported.lock().unwrap();
    let conflicts = if reported.is_empty() {
        "no conflict reported".to_string()
    } else {
        reported.join(", ")
    };
    let applied = match applied {
        Ok(()) => "applied".to_string(),
        Err(error) => format!("apply failed: {error}"),
    };
    let size = if changeset.is_empty() {
        "empty changeset; ".to_string()
    } else {
        String::new()
    };
    Ok(format!("{size}{conflicts}; {applied}; then {found}"))
}
