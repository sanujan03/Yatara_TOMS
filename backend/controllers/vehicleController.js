const Vehicle = require('../models/Vehicle');

const serializeVehicle = (vehicle) => ({
  _id: vehicle._id,
  model: vehicle.model,
  registrationNumber: vehicle.registrationNumber,
  capacity: vehicle.capacity,
  driverName: vehicle.driverName,
  driverPhone: vehicle.driverPhone,
  isAvailable: vehicle.isAvailable,
  createdAt: vehicle.createdAt,
  updatedAt: vehicle.updatedAt,
});

// @desc    Get all available vehicles
// @route   GET /api/vehicles
// @access  Private
const getVehicles = async (req, res) => {
  const isPrivileged = req.user.role === 'admin' || req.user.role === 'staff';
  const query = isPrivileged ? {} : { isAvailable: true };
  const vehicles = await Vehicle.find(query).sort({ createdAt: -1 });

  res.json(vehicles.map(serializeVehicle));
};

// @desc    Create a vehicle
// @route   POST /api/vehicles
// @access  Private/Admin/Staff
const createVehicle = async (req, res) => {
  const { model, registrationNumber, capacity, driverName, driverPhone, isAvailable } = req.body;

  if (!model || !registrationNumber) {
    return res.status(400).json({ message: 'Model and registration number are required' });
  }

  const existingVehicle = await Vehicle.findOne({ registrationNumber });
  if (existingVehicle) {
    return res.status(400).json({ message: 'Vehicle registration number already exists' });
  }

  const vehicle = await Vehicle.create({
    model,
    registrationNumber,
    capacity,
    driverName,
    driverPhone,
    isAvailable: typeof isAvailable === 'boolean' ? isAvailable : true,
  });

  res.status(201).json(serializeVehicle(vehicle));
};

// @desc    Update a vehicle
// @route   PUT /api/vehicles/:id
// @access  Private/Admin/Staff
const updateVehicle = async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle) {
    return res.status(404).json({ message: 'Vehicle not found' });
  }

  const { model, registrationNumber, capacity, driverName, driverPhone, isAvailable } = req.body;

  if (registrationNumber && registrationNumber !== vehicle.registrationNumber) {
    const existingVehicle = await Vehicle.findOne({ registrationNumber });
    if (existingVehicle) {
      return res.status(400).json({ message: 'Vehicle registration number already exists' });
    }
  }

  vehicle.model = model ?? vehicle.model;
  vehicle.registrationNumber = registrationNumber ?? vehicle.registrationNumber;
  vehicle.capacity = capacity ?? vehicle.capacity;
  vehicle.driverName = driverName ?? vehicle.driverName;
  vehicle.driverPhone = driverPhone ?? vehicle.driverPhone;
  vehicle.isAvailable = typeof isAvailable === 'boolean' ? isAvailable : vehicle.isAvailable;

  const updatedVehicle = await vehicle.save();
  res.json(serializeVehicle(updatedVehicle));
};

// @desc    Delete a vehicle
// @route   DELETE /api/vehicles/:id
// @access  Private/Admin/Staff
const deleteVehicle = async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle) {
    return res.status(404).json({ message: 'Vehicle not found' });
  }

  await vehicle.deleteOne();
  res.json({ message: 'Vehicle removed' });
};

module.exports = { getVehicles, createVehicle, updateVehicle, deleteVehicle };
