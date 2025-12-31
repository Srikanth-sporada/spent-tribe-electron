import sharp from 'sharp';
import png2icons from 'png2icons';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SOURCE_SVG = path.join(__dirname, '../public/logo.svg');
const OUTPUT_DIR = path.join(__dirname, '../public');
const PNG_OUTPUT = path.join(OUTPUT_DIR, 'icon.png');
const ICO_OUTPUT = path.join(OUTPUT_DIR, 'icon.ico');
const ICNS_OUTPUT = path.join(OUTPUT_DIR, 'icon.icns');

async function generateIcons() {
    console.log('Generating icons from logo.svg...');

    try {
        // 1. Generate High-Res PNG (512x512)
        // Adjust density to ensure high quality rasterization of SVG
        await sharp(SOURCE_SVG, { density: 300 })
            .resize(512, 512)
            .toFile(PNG_OUTPUT);
        console.log(`Generated: ${PNG_OUTPUT}`);

        // Read the generated PNG for png2icons
        const pngBuffer = fs.readFileSync(PNG_OUTPUT);

        // 2. Generate ICO (Windows)
        const icoBuffer = png2icons.createICO(pngBuffer, png2icons.HERMITE, 0, false);
        if (icoBuffer) {
            fs.writeFileSync(ICO_OUTPUT, icoBuffer);
            console.log(`Generated: ${ICO_OUTPUT}`);
        } else {
            console.error('Failed to create ICO');
        }

        // 3. Generate ICNS (Mac)
        const icnsBuffer = png2icons.createICNS(pngBuffer, png2icons.HERMITE, 0);
        if (icnsBuffer) {
            fs.writeFileSync(ICNS_OUTPUT, icnsBuffer);
            console.log(`Generated: ${ICNS_OUTPUT}`);
        } else {
            console.error('Failed to create ICNS');
        }

        console.log('Icon generation complete!');

    } catch (error) {
        console.error('Error generating icons:', error);
    }
}

generateIcons();
