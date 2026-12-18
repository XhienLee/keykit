#!/bin/sh
# Copies the shared files into one app.   ./sync.sh sendkey ../sendkey
# The manifest says which app keeps which file. Each app keeps its own copy, so it still runs as plain files on shared hosting.
set -e
[ $# -eq 2 ] && [ -d "$2" ] || { echo "usage: $0 <app name> <app folder>" >&2; exit 1; }
here=$(cd "$(dirname "$0")" && pwd)
grep -v '^#' "$here/keykit.manifest" | while read -r path apps; do
  case " $apps " in *" $1 "*) ;; *) continue ;; esac
  mkdir -p "$2/$(dirname "$path")"
  cp "$here/$path" "$2/$path"
done
echo "updated $2"
