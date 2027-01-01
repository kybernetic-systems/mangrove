# Experiments

Each folder here holds an experiment that tests a claim the wiki makes, so anyone can repeat it. A wiki page that relies on an experiment cites its folder, the versions it was run with, and the date its results were recorded.

Each experiment's README says:

- **the claim** it tests, which wiki pages rely on it, and what result would show the claim wrong. Design the experiment so that it could;
- **how to run it,** isolated from the runner's own settings, such as a shell's start-up file;
- **what it found,** with the date, the versions, and any build options that change the result.

Where the results can be checked automatically, the experiment compares them with the results it recorded, as `sqlite-constraints` does. A match shows that the result repeats. Whether the result supports the claim is argued in the README.

## When a result changes

When a run gives different results, such as with a new version, find out why before changing anything. If the claim no longer holds, correct the wiki pages that rely on it. Then record the new results, with the new date and versions, and say in the README what changed.

## Experiments

- [`sqlite-constraints`](sqlite-constraints/README.md): which constraints SQLite enforces on every statement, and which it can stop enforcing.
