#!/bin/bash

echo "Starting Book Tracker Application..."
echo "Backend will run on port 5001"
echo "Frontend will run on port 3000"
echo ""

# Kill any existing processes
pkill -f "concurrently\|react-scripts\|server.js" 2>/dev/null

# Wait a moment
sleep 1

# Start the application
npm run dev