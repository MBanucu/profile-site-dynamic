#!/data/data/com.termux/files/usr/bin/sh
# Termux:Boot entry for the dynamic profile site (port 18082).
# Installed as ~/.termux/boot/start-profile-site-dynamic
PREFIX=/data/data/com.termux/files/usr
"$PREFIX/bin/termux-wake-lock"
if "$PREFIX/bin/pgrep" -f "profile-site-prototype/build/index.js" >/dev/null 2>&1; then
  exit 0
fi
cd "$HOME/profile-site-prototype" || exit 1
nohup ./start.sh >> prototype.log 2>&1 &
