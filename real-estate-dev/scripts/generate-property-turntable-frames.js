const { execSync, spawnSync } = require("child_process");
const path = require("path");
const fs = require("fs");
const ffmpeg = require("ffmpeg-static");

const VIDEOS_DIR = path.join(__dirname, "../public/videos/property-turntables");
const FRAMES_DIR = path.join(VIDEOS_DIR, "frames");

const videos = [
  "verdant-residence",
  "palm-courtyard",
  "wadi-residence",
];

if (!fs.existsSync(FRAMES_DIR)) {
  fs.mkdirSync(FRAMES_DIR, { recursive: true });
}

function parseVideoMetadata(videoPath) {
  // ffmpeg -i outputs to stderr
  const result = spawnSync(ffmpeg, ["-i", videoPath], { encoding: "utf8" });
  const output = result.stderr;

  // Extract dimensions
  // Example: Stream #0:0(und): Video: h264 (Main) (avc1 / 0x31637661), yuv420p, 1920x1080 [SAR 1:1 DAR 16:9], 1599 kb/s, 24 fps, 24 tbr, 12288 tbn, 48 tbc (default)
  const dimMatch = output.match(/Video:.*?, (\d+)x(\d+)/);
  let width = 0;
  let height = 0;
  if (dimMatch) {
    width = parseInt(dimMatch[1], 10);
    height = parseInt(dimMatch[2], 10);
  }

  // Extract duration and FPS
  // Example: Duration: 00:00:02.00, start: 0.000000, bitrate: 1602 kb/s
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

videos.forEach((videoName) => {
  const mp4Path = path.join(VIDEOS_DIR, `${videoName}.mp4`);
  
  if (!fs.existsSync(mp4Path)) {
    console.warn(`Source video not found: ${mp4Path}`);
    return;
  }

  console.log(`Processing: ${videoName}`);

  const outputDir = path.join(FRAMES_DIR, videoName);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  } else {
    // Clean up existing frames
    fs.readdirSync(outputDir).forEach((file) => {
      fs.unlinkSync(path.join(outputDir, file));
    });
  }

  const metadata = parseVideoMetadata(mp4Path);
  console.log(`  Metadata: ${metadata.width}x${metadata.height}, ${metadata.fps} fps, ${metadata.duration}s`);

  // Generate frames
  // Use quality 80-90 as requested. 
  const framePattern = path.join(outputDir, "frame-%04d.webp");
  
  try {
    execSync(`"${ffmpeg}" -i "${mp4Path}" -c:v libwebp -q:v 85 "${framePattern}"`, { stdio: "inherit" });
  } catch (err) {
    console.error(`  Error extracting frames for ${videoName}: ${err.message}`);
    return;
  }

  // Count generated frames
  const frames = fs.readdirSync(outputDir).filter(f => f.endsWith(".webp"));
  const frameCount = frames.length;

  console.log(`  Extracted ${frameCount} frames.`);

  // Write manifest.json
  const manifest = {
    frameCount,
    fps: metadata.fps,
    width: metadata.width,
    height: metadata.height,
    duration: metadata.duration
  };

  fs.writeFileSync(
    path.join(outputDir, "manifest.json"),
    JSON.stringify(manifest, null, 2)
  );
  
  console.log(`  Manifest generated.\n`);
});

console.log("Done generating all frame sequences.");
