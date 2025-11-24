#!/bin/bash
set -e

cd /home/ec2-user/$APP_FOLDER_NAME

rm -rf current || true
mv backup1 current || (echo "No backup1 found!" && exit 1)
mv backup2 backup1 || true
mv backup3 backup2 || true

cd current
docker compose -f ci-cd/docker-compose.yml down || true
docker compose -f ci-cd/docker-compose.yml build --no-cache
docker compose -f ci-cd/docker-compose.yml up -d

# Очистка неиспользуемых образов
docker image prune -af

echo "App rollback successful!"
