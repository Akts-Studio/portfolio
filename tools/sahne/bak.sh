#!/bin/zsh
# bak.sh <ölçek> <örnek> sahne...
cd ${0:h}; o=$1; n=$2; shift 2
OLCEK=$o ORN=$n nice -n 10 /Applications/Blender.app/Contents/MacOS/Blender -b -P sahneler.py -- $@ 2>&1 | grep -E "Error|Trace|line " 
exit 0
