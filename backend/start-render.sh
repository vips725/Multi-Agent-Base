#!/bin/bash
# Each microservice runs as its own process; only the gateway is public.
[ -f /etc/secrets/serviceAccountKey.json ] && cp /etc/secrets/serviceAccountKey.json /app/services/auth/

export NODE_ENV=production
export AUTH_SERVICE=http://localhost:8001 CHAT_SERVICE=http://localhost:8002
export AGENT_SERVICE=http://localhost:8003 BILLING_SERVICE=http://localhost:8004

run() { (cd "/app/$1" && PORT="$2" MONGODB_URI="${3:-$MONGODB_URI}" exec node index.js) & }
run services/auth    8001 "$AUTH_MONGODB_URI"
run services/chat    8002 "$CHAT_MONGODB_URI"
run services/agent   8003 "$AGENT_MONGODB_URI"
run services/billing 8004 "$BILLING_MONGODB_URI"
run gateway "${PORT:-10000}"

wait -n   # if any service crashes, exit so Render restarts everything
exit 1