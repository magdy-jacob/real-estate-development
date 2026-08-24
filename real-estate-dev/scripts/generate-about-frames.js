const { execSync, spawnSync } = require("child_process");
const path = require("path");
const fs = require("fs");
const ffmpeg = require("ffmpeg-static");

const VIDEOS_DIR = path.join(__dirname, "../public/videos");
const ABOUT_MP4 = path.join(VIDEOS_DIR, "about.mp4");
const FRAMES_DIR = path.join(VIDEOS_DIR, "about-frames");

if (!fs.existsSync(ABOUT_MP4)) {
  console.error(`Source video not found: ${ABOUT_MP4}`);
  process.exit(1);
}

if (!fs.existsSync(FRAMES_DIR)) {
  fs.mkdirSync(FRAMES_DIR, { recursive: true });
} else {
  // Clean up existing frames
  fs.readdirSync(FRAMES_DIR).forEach((file) => {
    fs.unlinkSync(path.join(FRAMES_DIR, file));
  });
}

function parseVideoMetadata(videoPath) {
  const result = spawnSync(ffmpeg, ["-i", videoPath], { encoding: "utf8" });
  const output = result.stderr;

  const dimMatch = output.match(/Video:.*?, (\d+)x(\d+)/);
  let width = 0;
  let height = 0;
  if (dimMatch) {
    width = parseInt(dimMatch[1], 10);
    height = parseInt(dimMatch[2], 10);
  }

  const durMatch = output.match(/Duration: (\d{2}):(\d{2}):(\d{2}\.\d{2})/);
  let duration = 0;
  if (durMatch) {
    const hours = parseInt(durMatch[1], 10);
    const mins = parseInt(durMatch[2], 10);
    const secs = parseFloat(durMatch[3]);
    duration = hours * 3600 + mins * 60 + secs;
  }

  const fpsMatch = output.match(/, ([\d.]+) fps/);
  let fps = 0;
  if (fpsMatch) {
    fps = parseFloat(fpsMatch[1]);
  }

  return { width, height, duration, fps };
}

console.log("Processing about.mp4...");
const metadata = parseVideoMetadata(ABOUT_MP4);
console.log(`Metadata: ${metadata.width}x${metadata.height}, ${metadata.fps} fps, ${metadata.duration}s`);

const framePattern = path.join(FRAMES_DIR, "frame-%04d.webp");

try {
  // Extract frames with quality 85
  execSync(`"${ffmpeg}" -i "${ABOUT_MP4}" -c:v libwebp -q:v 85 "${framePattern}"`, { stdio: "inherit" });
} catch (err) {
  console.error(`Error extracting frames: ${err.message}`);
  process.exit(1);
}

const frames = fs.readdirSync(FRAMES_DIR).filter(f => f.endsWith(".webp"));
const frameCount = frames.length;

console.log(`Extracted ${frameCount} frames.`);

const manifest = {
  frameCount,
  fps: metadata.fps,
  width: metadata.width,
  height: metadata.height,
  duration: metadata.duration
};

fs.writeFileSync(
  path.join(FRAMES_DIR, "manifest.json"),
  JSON.stringify(manifest, null, 2)
);

console.log("Manifest generated. Done.");
