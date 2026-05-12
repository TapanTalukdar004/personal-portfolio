const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const directories = [
  path.join(__dirname, '../public/intro-screen'),
  path.join(__dirname, '../public/new-scrolling')
];

async function optimizeImages() {
  for (const dir of directories) {
    if (!fs.existsSync(dir)) {
      console.log(`Directory not found: ${dir}`);
      continue;
    }

    const files = fs.readdirSync(dir).filter(file => file.endsWith('.png'));
    console.log(`Found ${files.length} PNG files in ${dir}`);

    for (const file of files) {
      const filePath = path.join(dir, file);
      const webpPath = path.join(dir, file.replace('.png', '.webp'));

      try {
        await sharp(filePath)
          .webp({ quality: 80, effort: 6 }) // High quality, good compression
          .toFile(webpPath);
        
        console.log(`Converted ${file} to WebP`);
        
        // Remove the original PNG file
        fs.unlinkSync(filePath);
      } catch (error) {
        console.error(`Error converting ${file}:`, error);
      }
    }
  }
  console.log('Finished converting all images to WebP.');
}

optimizeImages();
