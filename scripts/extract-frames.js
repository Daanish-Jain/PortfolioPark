const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const VIDEO_PATH = path.join(__dirname, '../references/aboutme/CharacterVideoMain-enhanced.mp4');
const OUT_DIR = path.join(__dirname, '../public/character/frames');
const MANIFEST_PATH = path.join(__dirname, '../public/character/manifest.json');

const TARGET_FPS = 15;
const TARGET_WIDTH = 1080;

function main() {
  console.log('--- Starting Frame Extraction ---');

  if (!fs.existsSync(VIDEO_PATH)) {
    console.error(`Error: Video not found at ${VIDEO_PATH}`);
    process.exit(1);
  }

  // Ensure output directory exists
  if (fs.existsSync(OUT_DIR)) {
    console.log('Cleaning existing frames directory...');
    fs.rmSync(OUT_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  console.log(`Extracting frames at ${TARGET_FPS} FPS, scaled to ${TARGET_WIDTH}px width...`);
  console.log('This may take a minute depending on your CPU.');

  // Run FFmpeg
  const ffmpegArgs = [
    '-i', VIDEO_PATH,
    '-vf', `fps=${TARGET_FPS},scale=${TARGET_WIDTH}:-1`,
    '-c:v', 'libwebp',
    '-q:v', '75',
    path.join(OUT_DIR, '%03d.webp')
  ];

  const result = spawnSync('ffmpeg', ffmpegArgs, { stdio: 'inherit' });

  if (result.error) {
    console.error('\nERROR: FFmpeg failed to run. Is it installed and added to your PATH?');
    console.error(result.error.message);
    process.exit(1);
  }

  // Count generated frames
  const files = fs.readdirSync(OUT_DIR).filter(f => f.endsWith('.webp'));
  const frameCount = files.length;

  if (frameCount === 0) {
    console.error('ERROR: No frames were extracted.');
    process.exit(1);
  }

  // Generate manifest
  const manifest = {
    frameCount,
    fps: TARGET_FPS,
    width: TARGET_WIDTH,
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));

  console.log(`\nSuccess! Extracted ${frameCount} frames to ${OUT_DIR}`);
  console.log(`Manifest written to ${MANIFEST_PATH}`);
}

main();
