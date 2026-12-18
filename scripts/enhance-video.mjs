// Usage: npm run video
// Cleans and upscales the looping videos from media-src/raw into public/media.
//   1. delogo   : paints out the generator's corner watermark (interpolated from its surroundings)
//   2. hqdn3d   : light denoise, hides compression blocks so the upscale looks cleaner
//   3. scale    : lanczos upscale 720p -> 1080p
//   4. unsharp  : gentle sharpen to recover edge contrast after the upscale
//   5. libx264  : higher-quality re-encode, audio removed, fast-start for the web
// A source can only be so sharp: for true 1080p detail, regenerate the clip at 1080p.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, statSync } from 'node:fs'
import ffmpeg from 'ffmpeg-static'

const SRC = 'media-src/raw'
const OUT = 'public/media'
mkdirSync(OUT, { recursive: true })

// Watermark box on the 1280x720 originals (x, y, w, h), padded a few pixels.
const LOGO = 'x=1126:y=566:w=74:h=74'

const filters = [
  `delogo=${LOGO}`,
  'hqdn3d=2:1.5:4:3',
  'scale=1920:1080:flags=lanczos',
  'unsharp=5:5:0.8:3:3:0.0',
  'format=yuv420p',
].join(',')

for (const name of ['hero-loop', 'eternelle-loop']) {
  const input = `${SRC}/${name}.mp4`
  const output = `${OUT}/${name}.mp4`
  if (!existsSync(input)) {
    console.log(`${name}.mp4  skipped (not in ${SRC})`)
    continue
  }
  execFileSync(
    ffmpeg,
    [
      '-hide_banner', '-loglevel', 'error', '-y',
      '-i', input,
      '-vf', filters,
      '-an',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '20',
      '-maxrate', '5M', '-bufsize', '10M',
      '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
      output,
    ],
    { stdio: 'inherit' },
  )
  console.log(`${name}.mp4  ${Math.round(statSync(input).size / 1024)} KB -> ${Math.round(statSync(output).size / 1024)} KB (1920x1080)`)
}
