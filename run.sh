#!/bin/bash

set -e

echo "Starting Calculator App..."

if ! command -v docker &> /dev/null; then
    echo "Error: Docker is not installed"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "Error: Docker Compose is not installed"
    exit 1
fi

echo "Building and starting services..."
docker-compose up -d --build

echo "Waiting for services to be healthy..."
sleep 5

echo ""
echo "========================================="
echo "  Calculator App Started Successfully!"
echo "========================================="
echo ""
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:4000"
echo "Health:   http://localhost:4000/health"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

docker-compose ps