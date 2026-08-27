#!/bin/sh
cd "$(dirname "$0")"
(sleep 1; command -v open >/dev/null && open http://localhost:5173 || xdg-open http://localhost:5173) &
python3 -m http.server 5173
