#!/bin/bash
# usage: tools/bec_mix.sh <project-dir> <output.mp4> [music-volume]
# 180 fps subframes -> 3-frame motion blur -> 60 fps; voice ducks the music (sidechain), limiter on the bus.
set -e; P="$1"; OUT="$2"; M="${3:-0.6}"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$P/build-v/music.wav")
ffmpeg -v error -y -framerate $((60*${SUB:-3})) -i "$P/build-v/frames/%05d.jpg" -i "$P/build-v/music.wav" -i "$P/vo/voiceover.wav" \
 -filter_complex "[0:v]tmix=frames=${SUB:-3},fps=60,format=yuv420p[v];[2:a]aresample=44100,volume=1.4,pan=stereo|c0=c0|c1=c0,apad,asplit=2[vo][key];[1:a]volume=$M,equalizer=f=2000:t=o:w=1.5:g=-4[m];[m][key]sidechaincompress=threshold=0.02:ratio=5:attack=15:release=300[md];[md][vo]amix=inputs=2:normalize=0,alimiter=limit=0.92[a]" \
 -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 19 -threads 0 -pix_fmt yuv420p -c:a aac -b:a 192k -t "$D" -movflags +faststart "$OUT"
ffprobe -v error -show_entries format=duration:stream=codec_type,duration -of compact "$OUT"
