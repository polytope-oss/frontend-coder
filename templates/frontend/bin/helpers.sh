#!/bin/sh
# Common helper functions for bin scripts

# Function to echo (can be silenced)
echoh() {
    if [ "${SILENT_OUTPUT:-}" != "true" ]; then
        echo "$@"
    fi
}

# Function to convert kebab-case to PascalCase
kebab_to_pascal() {
    echo "$1" | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++)sub(/./,toupper(substr($i,1,1)),$i)}1' | sed 's/ //g'
}

# Function to convert route path to human-readable title
# e.g., users.$userId -> Users User Id, info -> Info
route_to_title() {
    echo "$1" | sed 's/\$//g' | sed 's/\./ /g' | sed 's/-/ /g' | sed 's/_/ /g' | awk '{for(i=1;i<=NF;i++)sub(/./,toupper(substr($i,1,1)),$i)}1'
}
