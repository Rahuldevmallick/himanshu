# Himanshu Parida – Home Nursing Website

A full-stack website for **Himanshu Parida, Registered Nurse**, Bhubaneswar, Odisha.

## Tech Stack
- **Frontend**: HTML5, CSS3 (custom, no frameworks), Vanilla JS
- **Backend**: Node.js + Express.js
- **Storage**: JSON file-based (no database needed — swap to MongoDB/PostgreSQL for production)

## Project Structure
```
himanshu-nurse/
├── server.js          # Express backend
├── package.json
├── data/
│   ├── bookings.json  # Saved appointments (auto-created)
│   └── contacts.json  # Contact messages (auto-created)
└── public/
    ├── index.html     # Main single-page website
    ├── css/style.css
    └── js/main.js
```

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run the server
```bash
# Production
npm start

# Development (auto-reload)
npm run dev
```

### 3. Open in browser
```
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Main website |
| POST | `/api/booking` | Submit appointment booking |
| GET | `/api/bookings` | View all bookings (admin) |
| POST | `/api/contact` | Submit contact message |
| GET | `/api/services` | List all nursing services |

## Booking Payload (POST /api/booking)
```json
{
  "name": "Patient Name",
  "phone": "+91 9999999999",
  "email": "optional@email.com",
  "service": "IV Cannulation & IV Fluids",
  "date": "2025-08-01",
  "time": "10:00",
  "address": "Full home address",
  "notes": "Any special instructions"
}
```

## Deployment Options

### Option A – VPS (DigitalOcean / AWS / etc.)
```bash
# Install Node.js, then:
npm install
npm start
# Use PM2 for process management:
npm install -g pm2
pm2 start server.js --name "himanshu-nurse"
pm2 save
```

### Option B – Railway / Render (free tier)
1. Push this folder to a GitHub repo
2. Connect to Railway.app or Render.com
3. Set start command: `node server.js`
4. Deploy!

### Option C – Upgrade to MongoDB
Replace the JSON file storage in `server.js` with `mongoose` for a proper database.

## Customization
- Phone, address, name: update in `public/index.html`
- Services list: update in `server.js` under `GET /api/services`
- Colors / fonts: CSS variables at the top of `public/css/style.css`
- Add WhatsApp API integration for instant booking notifications

## Contact Details (in website)
- **Name**: Himanshu Parida
- **Designation**: Registered Nurse
- **Phone**: +91 83277 80795
- **Location**: Raghunathpur, Bhubaneswar, Odisha
