// src/images/profile-pic.jpg から favicon-32x32.png と manifest 用のアイコンを作る。
// 画像を差し替えたときに `npm run icons` で実行し、生成物をコミットする。
import { mkdir } from "node:fs/promises"
import sharp from "sharp"

const source = new URL("../src/images/profile-pic.jpg", import.meta.url)
const publicDir = new URL("../public/", import.meta.url)
const sizes = [48, 72, 96, 144, 192, 256, 384, 512]

await mkdir(new URL("icons/", publicDir), { recursive: true })

for (const size of sizes) {
  await sharp(source.pathname)
    .resize(size, size)
    .png()
    .toFile(new URL(`icons/icon-${size}x${size}.png`, publicDir).pathname)
}
await sharp(source.pathname)
  .resize(32, 32)
  .png()
  .toFile(new URL("favicon-32x32.png", publicDir).pathname)

console.log("icons generated")
