#!/data/data/com.termux/files/usr/bin/sh
# Restart only the dynamic website (port 18082), nothing else.
# The supervisor records its pid in prototype.pid (see start.sh); kill that
# first, because its command line is just "sh ./start.sh" and a pgrep pattern
# cannot tell it apart from other services' start scripts.
cd "$HOME/profile-site-prototype" || exit 1

if [ -f prototype.pid ]; then
  kill "$(cat prototype.pid)" 2>/dev/null
fi
# Fallback for supervisors started before the pidfile existed, plus the
# Node child, whose command line is unambiguous.
for pid in $(pgrep -f 'profile-site-prototype/start.sh|build/index.js'); do
  if [ "$pid" != "$$" ]; then kill "$pid" 2>/dev/null; fi
done

# Wait until port 18082 is actually free, so the new supervisor does not
# crash-loop on EADDRINUSE against a surviving old process.
i=0
while curl -s -o /dev/null --max-time 1 http://127.0.0.1:18082/health; do
  i=$((i + 1))
  if [ "$i" -ge 10 ]; then
    echo "port 18082 still answering after 10s; not starting a second supervisor" >&2
    exit 1
  fi
  sleep 1
done

nohup ./start.sh >> prototype.log 2>&1 &
sleep 2
curl -s http://127.0.0.1:18082/health
echo
