#!/bin/bash

# Cloud Foundry deployment optimization script

echo "Preparing for Cloud Foundry deployment..."

# Backup original package.json
cp package.json package.json.backup

# Use production-optimized package.json
cp package.prod.json package.json

# Clean any existing builds
rm -rf .next node_modules

echo "Ready for deployment. Run: cf push"
echo "To restore: mv package.json.backup package.json"