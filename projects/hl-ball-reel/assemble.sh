#!/bin/bash
# hook (180 fps subframes -> 3-frame motion blur -> 60 fps) + 5 word cards + original audio
set -e; cd "$(dirname "$0")"; OUT=../../output/helioslabs-ball-reel; mkdir -p $OUT
D=(0.85 0.85 0.85 0.85 2.10)
ffmpeg -v error -y -framerate 180 -i build/hook/f%04d.jpg -i build/card0.png -i build/card1.png -i build/card2.png -i build/card3.png -i build/card4.png -i build/audio.wav \
 -filter_complex "[0:v]tmix=frames=3,fps=60,tpad=stop_mode=clone:stop=-1,trim=end_frame=126,setpts=PTS-STARTPTS,format=yuv420p,setsar=1[h];\
[1:v]loop=-1:1,fps=60,trim=end_frame=51,setpts=PTS-STARTPTS,format=yuv420p,setsar=1[c0];[2:v]loop=-1:1,fps=60,trim=end_frame=51,setpts=PTS-STARTPTS,format=yuv420p,setsar=1[c1];\
[3:v]loop=-1:1,fps=60,trim=end_frame=51,setpts=PTS-STARTPTS,format=yuv420p,setsar=1[c2];[4:v]loop=-1:1,fps=60,trim=end_frame=51,setpts=PTS-STARTPTS,format=yuv420p,setsar=1[c3];\
[5:v]loop=-1:1,fps=60,trim=end_frame=126,setpts=PTS-STARTPTS,format=yuv420p,setsar=1[c4];[h][c0][c1][c2][c3][c4]concat=n=6:v=1:a=0[v]" \
 -map "[v]" -map 6:a -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -r 60 -c:a aac -b:a 192k -shortest -movflags +faststart $OUT/helioslabs-ball-reel-9x16.mp4
ffprobe -v error -show_entries format=duration:stream=codec_type,duration,width,height -of compact $OUT/helioslabs-ball-reel-9x16.mp4
