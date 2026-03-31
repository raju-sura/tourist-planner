const fs = require('fs');
const https = require('https');

const dataSeederPath = 'backend/src/main/java/com/tourist/backend/DataSeeder.java';
let dataSeeder = fs.readFileSync(dataSeederPath, 'utf8');

const statesDataPath = 'frontend/src/data/statesData.js';
let statesData = fs.readFileSync(statesDataPath, 'utf8');

const fetchWikipediaImage = (title) => {
    return new Promise((resolve) => {
        // pithumbsize=1000 gets a good quality thumbnail
        const url = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=thumbnail&pithumbsize=1000&titles=${encodeURIComponent(title)}`;
        https.get(url, { headers: { 'User-Agent': 'TouristApp/1.0' } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const parsed = JSON.parse(data);
                    const pages = parsed.query.pages;
                    const pageId = Object.keys(pages)[0];
                    if (pageId !== '-1' && pages[pageId].thumbnail) {
                        resolve(pages[pageId].thumbnail.source);
                    } else {
                        resolve(null);
                    }
                } catch (e) {
                    resolve(null);
                }
            });
        }).on('error', () => resolve(null));
    });
};

const delay = ms => new Promise(r => setTimeout(r, ms));

async function main() {
    // 1. Update DataSeeder.java
    const regexDataSeeder = /\{"([^"]+)",\s*"([^"]+)",\s*"([^"]+)"\}/g;
    let match;
    const places = [];
    while ((match = regexDataSeeder.exec(dataSeeder)) !== null) {
        // avoid matching things that aren't actually places, but all 3-tuples in DataSeeder seem to be places.
        if (match[1] !== 'admin' && match[1] !== 'password') {
             places.push({ full: match[0], name: match[1], desc: match[2], fee: match[3] });
        }
    }
    
    console.log(`Found ${places.length} places in DataSeeder.java`);
    
    const fallbackImage = "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80";
    const imageMap = {};

    for (let p of places) {
        let searchTerm = p.name;
        if (searchTerm === 'Lonavala') searchTerm = 'Lonavla'; // wiki name
        if (searchTerm === 'Baga Beach') searchTerm = 'Baga, Goa';
        if (searchTerm === 'Calangute Beach') searchTerm = 'Calangute';
        
        let img = await fetchWikipediaImage(searchTerm);
        if (!img) {
            img = await fetchWikipediaImage(searchTerm + ' India');
        }
        if (!img) {
            img = fallbackImage;
        }
        imageMap[p.name] = img;
        console.log(`Fetched for ${p.name}: ${img}`);
        const replacement = `{"${p.name}", "${p.desc}", "${p.fee}", "${img}"}`;
        dataSeeder = dataSeeder.replace(p.full, replacement);
        await delay(50);
    }
    
    // Inject imageUrl logic in DataSeeder.java
    dataSeeder = dataSeeder.replace(
        'createPlace(p[0], p[1], Double.parseDouble(p[2]), dest);',
        'createPlace(p[0], p[1], Double.parseDouble(p[2]), dest, p.length > 3 ? p[3] : "");'
    );
    dataSeeder = dataSeeder.replace(
        'private void createPlace(String name, String description, Double entryFee, Destination destination)',
        'private void createPlace(String name, String description, Double entryFee, Destination destination, String imageUrl)'
    );
    dataSeeder = dataSeeder.replace(
        'p.setImageUrl("");',
        'p.setImageUrl(imageUrl);'
    );
    
    fs.writeFileSync(dataSeederPath, dataSeeder);
    console.log('Updated DataSeeder.java');

    // 2. Update statesData.js
    // Regex to match image fields in statesData.js: image: "https://images.unsplash.com/..."
    // Because it is multi-line with name, description, etc., let's just parse the name and next image line
    
    let statesLines = statesData.split('\n');
    let currentPlaceName = null;
    
    for (let i = 0; i < statesLines.length; i++) {
        const nameMatch = statesLines[i].match(/name:\s*"([^"]+)"/);
        if (nameMatch) {
            currentPlaceName = nameMatch[1];
        }
        
        const imageMatch = statesLines[i].match(/image:\s*"([^"]+)"/);
        if (imageMatch && currentPlaceName && imageMap[currentPlaceName]) {
            statesLines[i] = statesLines[i].replace(imageMatch[1], imageMap[currentPlaceName]);
            currentPlaceName = null; // reset until next place
        }
    }
    
    fs.writeFileSync(statesDataPath, statesLines.join('\n'));
    console.log('Updated statesData.js');
}

main();
