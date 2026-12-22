#!/data/data/com.termux/files/usr/bin/sh
# Consistent SQLite backup of the dynamic site database with rotation.
# Uses VACUUM INTO so the copy is transactionally consistent while the
# app keeps running. Keeps the newest 14 backups.
set -e
cd "$HOME/profile-site-prototype"
mkdir -p backups
stamp=$(date +%Y%m%d-%H%M%S)
out="backups/prototype-$stamp.db"
node -e "
const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync('data/prototype.db', { readOnly: true });
db.exec(\"VACUUM INTO '$out'\");
db.close();
"
ls -t backups/prototype-*.db | tail -n +15 | while read -r old; do rm -f "$old"; done
echo "$out"
