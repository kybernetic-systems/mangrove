#!/bin/sh
# Runs the experiment and compares its output with what it found when it was recorded.
set -eu
cd "$(dirname "$0")"
# LIBSQLITE3_FLAGS changes how the bundled SQLite is built, so clear it.
env -u LIBSQLITE3_FLAGS cargo run --quiet --locked > actual.txt 2>&1 || true
if diff -u expected.txt actual.txt; then
  echo "Same results as recorded."
  rm actual.txt
else
  echo "The results differ from those recorded; see the diff above." >&2
  exit 1
fi
