#!/data/data/com.termux/files/usr/bin/sh
# Start the dynamic website on the phone (static rollback site stays on 18080).
# Supervised: if the Node process dies (Android background killing under
# load), restart it after two seconds and log the exit code.
cd "$HOME/profile-site-prototype" || exit 1
echo $$ > prototype.pid
termux-wake-lock 2>/dev/null || true
export HOST=127.0.0.1
export PORT=18082
export PROTOCOL_HEADER=x-forwarded-proto
export HOST_HEADER=x-forwarded-host
while true; do
  echo "$(date '+%Y-%m-%d %H:%M:%S') starting dynamic website" >> prototype.log
  node build/index.js >> prototype.log 2>&1
  echo "$(date '+%Y-%m-%d %H:%M:%S') dynamic website exited with code $?, restarting" >> prototype.log
  sleep 2
done
