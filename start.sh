#!/data/data/com.termux/files/usr/bin/sh
# Start the dynamic prototype on the phone (live static site stays on 18080).
cd "$HOME/profile-site-prototype" || exit 1
export HOST=127.0.0.1
export PORT=18082
export ORIGIN=https://phone-router-phone.taila03a31.ts.net:8444
export PROTOCOL_HEADER=x-forwarded-proto
export HOST_HEADER=x-forwarded-host
exec node build/index.js
