#!/data/data/com.termux/files/usr/bin/sh
# Start the dynamic website on the phone (static rollback site stays on 18080).
cd "$HOME/profile-site-prototype" || exit 1
termux-wake-lock 2>/dev/null || true
export HOST=127.0.0.1
export PORT=18082
export PROTOCOL_HEADER=x-forwarded-proto
export HOST_HEADER=x-forwarded-host
echo "$(date '+%Y-%m-%d %H:%M:%S') starting dynamic website" >> prototype.log
exec node build/index.js >> prototype.log 2>&1
