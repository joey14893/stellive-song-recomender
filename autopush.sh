#!/bin/bash

# Configuration
INTERVAL=300 # Sleep time in seconds (5 minutes)
REMOTE="origin"
BRANCH="main" # Adjust if your branch is different

echo "Starting autopush.sh... monitoring for changes every $INTERVAL seconds."

while true; do
  # Check for changes
  if [[ -n $(git status -s) ]]; then
    echo "Changes detected! Committing and pushing..."
    git add .
    git commit -m "Auto-commit: $(date)"
    
    # Try to push, but don't fail if it doesn't work (e.g., no internet or auth issue)
    if git push $REMOTE $BRANCH; then
      echo "Successfully pushed to GitHub."
    else
      echo "Push failed. Check your internet connection or GitHub credentials."
    fi
  else
    # echo "No changes detected. Sleeping..."
    :
  fi
  
  sleep $INTERVAL
done
