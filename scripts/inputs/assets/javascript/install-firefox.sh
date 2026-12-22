#!/usr/bin/env bash
# Unpacks /out/firefox.tar.xz to /opt/firefox, and installs the libraries Firefox
# loads.
set -euo pipefail

export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq --no-install-recommends \
  libasound2 libdbus-glib-1-2 libgtk-3-0 libx11-xcb1 libxt6 >/dev/null
tar -xJf /out/firefox.tar.xz -C /opt
