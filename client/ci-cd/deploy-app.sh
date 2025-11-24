#!/bin/bash
set -e

docker compose -f ci-cd/docker-compose.yml build --no-cache
docker compose -f ci-cd/docker-compose.yml up -d
docker image prune -af

echo "App deploy successful!"
