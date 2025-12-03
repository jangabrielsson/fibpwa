#!/bin/sh
set -e

echo "Starting HC3 PWA..."

# Start backend API server
cd /app/backend
node server.js &

# Start frontend server
cd /app
serve -s public -l 3000 &

# Wait for any process to exit
wait -n

# Exit with status of process that exited first
exit $?
