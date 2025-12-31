import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
    packagerConfig: {
        icon: path.join(__dirname, 'public/icon'), // Forge adds .ico, .icns automatically
        executableName: 'SpendTribe',
    },
    rebuildConfig: {},
    makers: [
        {
            name: '@electron-forge/maker-squirrel',
            config: {
                name: 'SpendTribe',
                setupIcon: path.join(__dirname, 'public/icon.ico'),
            },
        },
        {
            name: '@electron-forge/maker-zip',
            platforms: ['darwin'],
        },
        {
            name: '@electron-forge/maker-deb',
            config: {
                options: {
                    icon: path.join(__dirname, 'public/icon.png'),
                },
            },
        },
        {
            name: '@electron-forge/maker-rpm',
            config: {
                options: {
                    icon: path.join(__dirname, 'public/icon.png'),
                },
            },
        },
    ],
};
