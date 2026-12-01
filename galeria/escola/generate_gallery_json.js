const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'fotos');
const outputFile = path.join(__dirname, 'images.json');

// Supported image extensions
const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];

fs.readdir(directoryPath, (err, files) => {
    if (err) {
        return console.log('Unable to scan directory: ' + err);
    }

    const images = files.filter(file => {
        const ext = path.extname(file).toLowerCase();
        return imageExtensions.includes(ext);
    }).map(file => {
        // Create a human-readable name from the filename
        // Remove extension and replace underscores/hyphens with spaces
        const name = path.basename(file, path.extname(file))
            .replace(/[-_]/g, ' ')
            .replace(/\b\w/g, l => l.toUpperCase()); // Capitalize first letter of each word

        return {
            filename: file,
            name: name
        };
    });

    const jsonContent = JSON.stringify(images, null, 2);

    fs.writeFile(outputFile, jsonContent, 'utf8', (err) => {
        if (err) {
            return console.log('An error occured while writing JSON Object to File.');
        }
        console.log('images.json has been saved with ' + images.length + ' images!');
        console.log('Open index.html to see your gallery.');
    });
});
