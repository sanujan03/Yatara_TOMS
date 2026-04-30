const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const connectDB = require('../config/db');
const Package = require('../models/Package');
const Vehicle = require('../models/Vehicle');

const packagesPath = path.resolve(__dirname, '../../data/packages.json');
const vehiclesPath = path.resolve(__dirname, '../../data/vehicles.json');

async function loadData() {
  try {
    await connectDB();
    const packages = require(packagesPath);
    const vehicles = require(vehiclesPath);

    console.log('Clearing existing collections...');
    await Package.deleteMany({});
    await Vehicle.deleteMany({});

    console.log(`Inserting ${packages.length} packages...`);
    await Package.insertMany(
      packages.map((p) => ({
        name: p.title,
        description: p.description,
        destination: p.city,
        duration: p.durationDays,
        price: p.price,
        images: p.images,
      }))
    );

    console.log(`Inserting ${vehicles.length} vehicles...`);
    await Vehicle.insertMany(
      vehicles.map((v) => ({
        model: `${v.make} ${v.model}`,
        registrationNumber: v.licensePlate,
        capacity: v.seats,
        driverName: v.driverName || '',
        driverPhone: v.driverPhone || '',
        isAvailable: true,
      }))
    );

    console.log('Seeding completed successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

loadData();
