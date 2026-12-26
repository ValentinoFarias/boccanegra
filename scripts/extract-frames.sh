#!/bin/bash
# =============================================================================
# extract-frames.sh
# Turns the "mouth opening" video into numbered .webp frames for the website.
#
# Usage:
#   bash scripts/extract-frames.sh <video> [first] [last] [step]
#
#   first / last: which video frames to use (the count starts at 0)
#   step:         1 = keep every frame, 2 = one of every two...
#
# Example:
#   bash scripts/extract-frames.sh ~/Downloads/mouth.mp4 28 120 2
#
# Needs: ffmpeg and cwebp (brew install ffmpeg webp)
# =============================================================================

# Stop if any command fails or a variable is missing
set -euo pipefail

VIDEO="${1:?Usage: bash scripts/extract-frames.sh <video> [first] [last] [step]}"
FIRST="${2:-28}"  # the lips start to move around here
LAST="${3:-120}"  # mouth fully open, same pose as mouth-base.webp
STEP="${4:-2}"
QUALITY=80        # webp quality, 0-100

# Always save inside the project, wherever the script is run from
PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
OUTPUT_DIR="$PROJECT_DIR/public/images/mouth/opening"

# Temporary folder for the PNGs, deleted when the script ends
TEMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TEMP_DIR"' EXIT

# 1. Take the chosen frames out of the video as PNG
ffmpeg -v error -i "$VIDEO" \
  -vf "select='between(n,$FIRST,$LAST)*not(mod(n-$FIRST,$STEP))'" \
  -fps_mode passthrough "$TEMP_DIR/frame-%03d.png"

# 2. Remove the frames of a previous run, so old and new never mix
mkdir -p "$OUTPUT_DIR"
rm -f "$OUTPUT_DIR"/frame-*.webp

# 3. Convert each PNG to webp
for png in "$TEMP_DIR"/frame-*.png; do
  name="$(basename "$png" .png)"
  cwebp -quiet -q "$QUALITY" "$png" -o "$OUTPUT_DIR/$name.webp"
done

echo "Done: $(ls "$OUTPUT_DIR" | wc -l | tr -d ' ') frames in $OUTPUT_DIR ($(du -sh "$OUTPUT_DIR" | cut -f1 | tr -d ' '))"
