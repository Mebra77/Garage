const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let users = [];

let vehicles = [
];

let technicians = [];

let services = [];

let payments = [];

function getNextId(items, idField) {
  return items.length ? items[items.length - 1][idField] + 1 : 1;
}

function findById(items, idField, id) {
  return items.find((item) => item[idField] === Number(id));
}

app.get('/', (req, res) => {
  res.json({ message: 'Garage CRUD API is running' });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  const user = users.find((item) => item.username === username && item.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }

  res.json({ message: 'Login successful', user });
});

app.get('/users', (req, res) => {
  res.json(users);
});

app.get('/users/:id', (req, res) => {
  const user = findById(users, 'user_id', req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json(user);
});

app.post('/users', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  const usernameExists = users.some((user) => user.username === username);

  if (usernameExists) {
    return res.status(409).json({ message: 'Username already exists' });
  }

  const user = {
    user_id: getNextId(users, 'user_id'),
    username,
    password,
  };

  users.push(user);
  res.status(201).json({ message: 'User created successfully', user });
});

app.put('/users/:id', (req, res) => {
  const user = findById(users, 'user_id', req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const { username, password } = req.body;
  
  if (username && users.some((item) => item.username === username && item.user_id !== user.user_id)) {
    return res.status(409).json({ message: 'Username already exists' });
  }

  user.username = username || user.username;
  user.password = password || user.password;

  res.json({ message: 'User updated successfully', user });
});

app.delete('/users/:id', (req, res) => {
  const user = findById(users, 'user_id', req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  vehicles = vehicles.map((vehicle) => (
    vehicle.user_id === user.user_id ? { ...vehicle, user_id: null } : vehicle
  ));
  users = users.filter((item) => item.user_id !== user.user_id);

  res.json({ message: 'User deleted successfully', user });
});

app.get('/vehicles', (req, res) => {
  res.json(vehicles);
});

app.get('/vehicles/:id', (req, res) => {
  const vehicle = findById(vehicles, 'vehicle_id', req.params.id);

  if (!vehicle) {
    return res.status(404).json({ message: 'Vehicle not found' });
  }

  res.json(vehicle);
});

app.post('/vehicles', (req, res) => {
  const {
    licence_plate,
    vehicle_type,
    vehicle_model,
    year_of_manufacture,
    owner_name,
    owner_contact,
    user_id,
  } = req.body;

  if (!licence_plate || !vehicle_type || !vehicle_model || !year_of_manufacture || !owner_name || !owner_contact) {
    return res.status(400).json({
      message: 'Licence plate, vehicle type, vehicle model, year, owner name, and owner contact are required',
    });
  }

  const plateExists = vehicles.some((vehicle) => vehicle.licence_plate === licence_plate);

  if (plateExists) {
    return res.status(409).json({ message: 'Licence plate already exists' });
  }

  if (user_id && !findById(users, 'user_id', user_id)) {
    return res.status(400).json({ message: 'User does not exist' });
  }

  const vehicle = {
    vehicle_id: getNextId(vehicles, 'vehicle_id'),
    licence_plate,
    vehicle_type,
    vehicle_model,
    year_of_manufacture,
    owner_name,
    owner_contact,
    user_id: user_id || null,
  };

  vehicles.push(vehicle);
  res.status(201).json({ message: 'Vehicle created successfully', vehicle });
});

app.put('/vehicles/:id', (req, res) => {
  const vehicle = findById(vehicles, 'vehicle_id', req.params.id);

  if (!vehicle) {
    return res.status(404).json({ message: 'Vehicle not found' });
  }

  const {
    licence_plate,
    vehicle_type,
    vehicle_model,
    year_of_manufacture,
    owner_name,
    owner_contact,
    user_id,
  } = req.body;

  if (licence_plate && vehicles.some((item) => item.licence_plate === licence_plate && item.vehicle_id !== vehicle.vehicle_id)) {
    return res.status(409).json({ message: 'Licence plate already exists' });
  }

  if (user_id && !findById(users, 'user_id', user_id)) {
    return res.status(400).json({ message: 'User does not exist' });
  }

  vehicle.licence_plate = licence_plate || vehicle.licence_plate;
  vehicle.vehicle_type = vehicle_type || vehicle.vehicle_type;
  vehicle.vehicle_model = vehicle_model || vehicle.vehicle_model;
  vehicle.year_of_manufacture = year_of_manufacture || vehicle.year_of_manufacture;
  vehicle.owner_name = owner_name || vehicle.owner_name;
  vehicle.owner_contact = owner_contact || vehicle.owner_contact;
  vehicle.user_id = user_id === undefined ? vehicle.user_id : user_id;

  res.json({ message: 'Vehicle updated successfully', vehicle });
});

app.delete('/vehicles/:id', (req, res) => {
  const vehicle = findById(vehicles, 'vehicle_id', req.params.id);

  if (!vehicle) {
    return res.status(404).json({ message: 'Vehicle not found' });
  }

  if (services.some((service) => service.vehicle_id === vehicle.vehicle_id)) {
    return res.status(409).json({ message: 'Cannot delete vehicle with services' });
  }

  if (payments.some((payment) => payment.vehicle_id === vehicle.vehicle_id)) {
    return res.status(409).json({ message: 'Cannot delete vehicle with payments' });
  }

  vehicles = vehicles.filter((item) => item.vehicle_id !== vehicle.vehicle_id);
  res.json({ message: 'Vehicle deleted successfully', vehicle });
});

app.get('/technicians', (req, res) => {
  res.json(technicians);
});

app.get('/technicians/:id', (req, res) => {
  const technician = findById(technicians, 'tech_id', req.params.id);

  if (!technician) {
    return res.status(404).json({ message: 'Technician not found' });
  }

  res.json(technician);
});

app.post('/technicians', (req, res) => {
  const { name, role, assigned_tasks } = req.body;

  if (!name || !role) {
    return res.status(400).json({ message: 'Name and role are required' });
  }

  const technician = {
    tech_id: getNextId(technicians, 'tech_id'),
    name,
    role,
    assigned_tasks: assigned_tasks || '',
  };

  technicians.push(technician);
  res.status(201).json({ message: 'Technician created successfully', technician });
});

app.put('/technicians/:id', (req, res) => {
  const technician = findById(technicians, 'tech_id', req.params.id);

  if (!technician) {
    return res.status(404).json({ message: 'Technician not found' });
  }

  const { name, role, assigned_tasks } = req.body;
  technician.name = name || technician.name;
  technician.role = role || technician.role;
  technician.assigned_tasks = assigned_tasks === undefined ? technician.assigned_tasks : assigned_tasks;

  res.json({ message: 'Technician updated successfully', technician });
});

app.delete('/technicians/:id', (req, res) => {
  const technician = findById(technicians, 'tech_id', req.params.id);

  if (!technician) {
    return res.status(404).json({ message: 'Technician not found' });
  }

  technicians = technicians.filter((item) => item.tech_id !== technician.tech_id);
  res.json({ message: 'Technician deleted successfully', technician });
});

app.get('/services', (req, res) => {
  res.json(services);
});

app.get('/services/:id', (req, res) => {
  const service = findById(services, 's_id', req.params.id);

  if (!service) {
    return res.status(404).json({ message: 'Service not found' });
  }

  res.json(service);
});

app.post('/services', (req, res) => {
  const { vehicle_id, s_description, service_cost, service_date } = req.body;

  if (!vehicle_id || !s_description || service_cost === undefined || !service_date) {
    return res.status(400).json({
      message: 'Vehicle ID, service description, service cost, and service date are required',
    });
  }

  if (!findById(vehicles, 'vehicle_id', vehicle_id)) {
    return res.status(400).json({ message: 'Vehicle does not exist' });
  }

  const service = {
    s_id: getNextId(services, 's_id'),
    vehicle_id,
    s_description,
    service_cost,
    service_date,
  };

  services.push(service);
  res.status(201).json({ message: 'Service created successfully', service });
});

app.put('/services/:id', (req, res) => {
  const service = findById(services, 's_id', req.params.id);

  if (!service) {
    return res.status(404).json({ message: 'Service not found' });
  }

  const { vehicle_id, s_description, service_cost, service_date } = req.body;

  if (vehicle_id && !findById(vehicles, 'vehicle_id', vehicle_id)) {
    return res.status(400).json({ message: 'Vehicle does not exist' });
  }

  service.vehicle_id = vehicle_id || service.vehicle_id;
  service.s_description = s_description || service.s_description;
  service.service_cost = service_cost === undefined ? service.service_cost : service_cost;
  service.service_date = service_date || service.service_date;

  res.json({ message: 'Service updated successfully', service });
});

app.delete('/services/:id', (req, res) => {
  const service = findById(services, 's_id', req.params.id);

  if (!service) {
    return res.status(404).json({ message: 'Service not found' });
  }

  if (payments.some((payment) => payment.s_id === service.s_id)) {
    return res.status(409).json({ message: 'Cannot delete service with payments' });
  }

  services = services.filter((item) => item.s_id !== service.s_id);
  res.json({ message: 'Service deleted successfully', service });
});

app.get('/payments', (req, res) => {
  res.json(payments);
});

app.get('/payments/:id', (req, res) => {
  const payment = findById(payments, 'paymentID', req.params.id);

  if (!payment) {
    return res.status(404).json({ message: 'Payment not found' });
  }

  res.json(payment);
});

app.post('/payments', (req, res) => {
  const { vehicle_id, s_id, PaymentAmount, PaymentDate } = req.body;

  if (!vehicle_id || !s_id || PaymentAmount === undefined || !PaymentDate) {
    return res.status(400).json({
      message: 'Vehicle ID, service ID, payment amount, and payment date are required',
    });
  }

  if (!findById(vehicles, 'vehicle_id', vehicle_id)) {
    return res.status(400).json({ message: 'Vehicle does not exist' });
  }

  if (!findById(services, 's_id', s_id)) {
    return res.status(400).json({ message: 'Service does not exist' });
  }

  const payment = {
    paymentID: getNextId(payments, 'paymentID'),
    vehicle_id,
    s_id,
    PaymentAmount,
    PaymentDate,
  };

  payments.push(payment);
  res.status(201).json({ message: 'Payment created successfully', payment });
});

app.put('/payments/:id', (req, res) => {
  const payment = findById(payments, 'paymentID', req.params.id);

  if (!payment) {
    return res.status(404).json({ message: 'Payment not found' });
  }

  const { vehicle_id, s_id, PaymentAmount, PaymentDate } = req.body;

  if (vehicle_id && !findById(vehicles, 'vehicle_id', vehicle_id)) {
    return res.status(400).json({ message: 'Vehicle does not exist' });
  }

  if (s_id && !findById(services, 's_id', s_id)) {
    return res.status(400).json({ message: 'Service does not exist' });
  }

  payment.vehicle_id = vehicle_id || payment.vehicle_id;
  payment.s_id = s_id || payment.s_id;
  payment.PaymentAmount = PaymentAmount === undefined ? payment.PaymentAmount : PaymentAmount;
  payment.PaymentDate = PaymentDate || payment.PaymentDate;

  res.json({ message: 'Payment updated successfully', payment });
});

app.delete('/payments/:id', (req, res) => {
  const payment = findById(payments, 'paymentID', req.params.id);

  if (!payment) {
    return res.status(404).json({ message: 'Payment not found' });
  }

  payments = payments.filter((item) => item.paymentID !== payment.paymentID);
  res.json({ message: 'Payment deleted successfully', payment });
});

module.exports = app;
