const { execFile } = require("child_process");
const fs = require("fs");
const path = require("path");
const ffmpeg = require("ffmpeg-static");

const inputVideo = path.join(__dirname, "..", "public", "videos", "architectural-construction-web.mp4");
const outputDir = path.join(__dirname, "..", "public", "videos", "frames");
const manifestPath = path.join(outputDir, "manifest.json");

// Ensure the frames directory exists and is empty
if (fs.existsSync(outputDir)) {
  fs.rmSync(outputDir, { recursive: true, force: true });
}
fs.mkdirSync(outputDir, { recursive: true });

console.log(`Starting WebP frame extraction from: ${inputVideo}`);
console.log(`Output directory: ${outputDir}`);

// The ffmpeg command
// -i inputVideo
// -vf scale='min(1280,iw)':-1 (Scale width to max 1280, preserve aspect ratio)
// -c:v libwebp
// -q:v 85
// -pix_fmt yuv420p
// frame-%04d.webp
const args = [
  "-i", inputVideo,
  "-vf", "scale='min(1280,iw)':-1",
  "-c:v", "libwebp",
  "-q:v", "85",
  "-preset", "default",
  path.join(outputDir, "frame-%04d.webp")
];

execFile(ffmpeg, args, (error, stdout, stderr) => {
  if (error) {
    console.error("FFmpeg error:", error);
    process.exit(1);
  }

  // Count the extracted frames
  const files = fs.readdirSync(outputDir).filter(f => f.endsWith(".webp"));
  const frameCount = files.length;

  console.log(`Successfully extracted ${frameCount} frames.`);

  // Write manifest.json
  const manifest = {
    frameCount: frameCount,
    fps: 24, // Assuming 24fps base
    width: 1280,
    height: 720,
    duration: frameCount / 24
  };

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`Manifest created at: ${manifestPath}`);
});
