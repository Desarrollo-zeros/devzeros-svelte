import sharp from 'sharp';
import fs from 'fs';

async function convert() {
  try {
    await sharp('static/images/logo-devzeros.png')
      .resize({ width: 324 })
      .webp({ quality: 80 })
      .toFile('static/images/logo-devzeros.webp');
    console.log('logo converted');

    await sharp('static/images/DevZerosaurio.png')
      .resize({ width: 420 })
      .webp({ quality: 80 })
      .toFile('static/images/DevZerosaurio.webp');
    console.log('dino converted and resized');
  } catch (err) {
    console.error(err);
  }
}

convert();
