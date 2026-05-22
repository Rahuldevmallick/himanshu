const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Simple file-based storage for bookings
const BOOKINGS_FILE = path.join(__dirname, 'data', 'bookings.json');
const CONTACTS_FILE = path.join(__dirname, 'data', 'contacts.json');

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'));
}
if (!fs.existsSync(BOOKINGS_FILE)) fs.writeFileSync(BOOKINGS_FILE, '[]');
if (!fs.existsSync(CONTACTS_FILE)) fs.writeFileSync(CONTACTS_FILE, '[]');

function readJSON(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf-8')); } catch { return []; }
}
function writeJSON(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// ─── Routes ────────────────────────────────────────────────────────────────

// Serve main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// POST: Book an appointment
app.post('/api/booking', (req, res) => {
  const { name, phone, email, service, date, time, address, notes } = req.body;
  if (!name || !phone || !service || !date) {
    return res.status(400).json({ success: false, message: 'Name, phone, service and date are required.' });
  }
  const bookings = readJSON(BOOKINGS_FILE);
  const booking = {
    id: Date.now(),
    name, phone, email, service, date, time, address, notes,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  bookings.push(booking);
  writeJSON(BOOKINGS_FILE, bookings);
  res.json({ success: true, message: 'Booking received! We will contact you shortly to confirm.', id: booking.id });
});

// GET: All bookings (admin)
app.get('/api/bookings', (req, res) => {
  const bookings = readJSON(BOOKINGS_FILE);
  res.json(bookings);
});

// POST: Contact form
app.post('/api/contact', (req, res) => {
  const { name, phone, message } = req.body;
  if (!name || !phone || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }
  const contacts = readJSON(CONTACTS_FILE);
  const contact = { id: Date.now(), name, phone, message, createdAt: new Date().toISOString() };
  contacts.push(contact);
  writeJSON(CONTACTS_FILE, contacts);
  res.json({ success: true, message: 'Message received! We\'ll get back to you soon.' });
});

// GET: Services list
app.get('/api/services', (req, res) => {
  res.json([
    { id: 1, name: 'IV Cannulation & IV Fluids', desc: 'Safe IV line insertion and fluid administration at home.', icon: '💉' },
    { id: 2, name: "Foley's Catheterization", desc: 'Sterile catheter insertion and urine output care.', icon: '🏥' },
    { id: 3, name: 'Tracheostomy Care & Suction', desc: 'Cleaning, suction and maintenance of tracheostomy tube.', icon: '🫁' },
    { id: 4, name: 'Dressing, Wound Care & Bed Sore', desc: 'Professional dressing for wounds, surgical sites and bed sores.', icon: '🩹' },
    { id: 5, name: 'Ryle\'s Tube / Feeding Tube', desc: 'Safe insertion and feeding support for patients.', icon: '🩺' },
    { id: 6, name: 'Colostomy Bag Change', desc: 'Hygienic colostomy care and pouch replacement.', icon: '🔄' },
    { id: 7, name: 'IV Fluids & IV Management', desc: 'IV saline, antibiotics and drip monitoring at home.', icon: '🧪' },
    { id: 8, name: 'Blood Transfusion Assistance', desc: 'Assistance and monitoring during transfusion as prescribed.', icon: '🩸' },
    { id: 9, name: 'Post-Operative & Elderly Care', desc: 'Vital monitoring, medication management and general nursing care at home.', icon: '👴' },
    { id: 10, name: 'General Nursing Care', desc: 'Patient assessment, vital checkup and health support.', icon: '📋' },
  ]);
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
