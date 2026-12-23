#!/data/data/com.termux/files/usr/bin/sh
# Restart only the dynamic website (port 18082), nothing else.
for pid in $(pgrep -f 'profile-site-prototype/start.sh|build/index.js'); do
  if [ "$pid" != "$$" ]; then kill "$pid" 2>/dev/null; fi
done
sleep 1
cd "$HOME/profile-site-prototype" || exit 1
nohup ./start.sh >> prototype.log 2>&1 &
sleep 2
curl -s http://127.0.0.1:18082/health
echo
