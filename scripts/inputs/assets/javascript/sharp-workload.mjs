import sharp from 'sharp'

const photo = await sharp({
  create: {
    width: 6000,
    height: 4000,
    channels: 3,
    noise: { type: `gaussian`, mean: 128, sigma: 30 },
  },
})
  .jpeg()
  .toBuffer()

for (let i = 0; i < 10; i++) {
  await sharp(photo).resize(800).jpeg().toBuffer()
}
