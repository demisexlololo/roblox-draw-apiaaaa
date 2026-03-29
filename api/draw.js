const Jimp = require('jimp');

module.exports = async (req, res) => {
    const { url, w, h } = req.query;

    if (!url) {
        return res.status(400).send("missing url");
    }

    const width = parseInt(w) || 100;
    const height = parseInt(h) || 100;

    try {
        const image = await Jimp.read(url);
        
        // Resize image to requested dimensions
        image.resize(width, height);

        let response = `${width},${height};`;
        const pixels = [];

        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const pixel = Jimp.intToRGBA(image.getPixelColor(x, y));
                pixels.push(`${pixel.r},${pixel.g},${pixel.b}`);
            }
        }

        response += pixels.join(';');
        
        res.setHeader('Content-Type', 'text/plain');
        res.status(200).send(response);
    } catch (error) {
        console.error(error);
        res.status(500).send("failed to process image: " + error.message);
    }
};
