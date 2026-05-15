#!/bin/sh
scriptDir="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
exec "$scriptDir/backend/mvnw" "$@"
