#!/bin/zsh
cd ${0:h}
./bak.sh 1 96 ad ad_dar studyo studyo_dar
SEKANS=ad OLCEK=.75 ORN=48 nice -n 10 /Applications/Blender.app/Contents/MacOS/Blender -b -P sahneler.py 2>&1 | grep -E "Error|Trace"
SEKANS=studyo OLCEK=.75 ORN=48 nice -n 10 /Applications/Blender.app/Contents/MacOS/Blender -b -P sahneler.py 2>&1 | grep -E "Error|Trace"
echo BITTI
