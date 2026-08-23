const { execFile } = require("child_process");
const ffmpeg = require("ffmpeg-static");
const path = require("path");

const input = path.join(__dirname, "public", "videos", "architectural-construction.mp4");
const output = path.join(__dirname, "public", "videos", "architectural-construction-optimized.mp4");

const args = [
  "-y", // Overwrite output file without asking
  "-i", input,
  "-c:v", "libx264",
  "-preset", "veryfast", // Fast encoding
  "-g", "5", // Keyframe every 5 frames
  "-keyint_min", "5",
  "-movflags", "faststart", // Crucial for immediate playback
  "-pix_fmt", "yuv420p",
  "-an", // Remove audio
  output
];

console.log("Starting video optimization...");

execFile(ffmpeg, args, (error, stdout, stderr) => {
  if (error) {
    console.error("Error occurred:", error);
    process.exit(1);
  }
  console.log("Video optimized successfully!");
  console.log("Output saved to:", output);
});
