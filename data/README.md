These JSON files provide dummy data for local development and quick seeding.

Files:
- data/packages.json — 25 sample travel packages (cities across Sri Lanka). Each object includes: `id`, `title`, `city`, `price`, `durationDays`, `description`, `images` (array of image URLs).
- data/vehicles.json — 10 sample vehicles. Each object includes: `id`, `make`, `model`, `type`, `seats`, `pricePerDay`, `licensePlate`, `images`.

Usage:
- Import these files in local seed scripts or copy entries into your database.
- Image URLs use picsum.photos placeholders. Replace with production image URLs when ready.

Example (Node):

const packages = require('../data/packages.json');
const vehicles = require('../data/vehicles.json');

// then insert into MongoDB via your models.
