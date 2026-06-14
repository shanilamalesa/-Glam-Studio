# Glam Studio USSD Customer Support

> **Project 2B** — Mctaba Labs Full-Stack Marathon

A USSD customer support line for **Glam Studio**, a hair salon. Customers dial `*384*CODE#` from any phone — no internet needed — to check prices, book appointments, check stylist availability, and report issues. The salon owner manages everything from a web dashboard.

---

## The Business

**Glam Studio** is a hair salon that receives dozens of calls daily from customers asking the same questions:

1. *"How much is a braid/haircut/treatment?"*
2. *"Can I book an appointment?"*
3. *"Which stylist is available?"*
4. *"I want to report an issue with my last visit"*
5. *"How do I contact the salon?"*

Before this system, the owner answered every question manually by phone. Now customers self-serve via USSD 24/7.

---

## Menu Tree

Dial 384CODE#

│

├── Language selection

│   ├── 1. English

│   └── 2. Kiswahili

│

└── Main Menu

├── 1. Check prices → END (shows services + prices from DB)

├── 2. Book appointment

│     ├── Choose service (Braids / Haircut / Treatment)

│     ├── Choose stylist (Amina / Grace / Fatuma)

│     ├── Choose date (Today / Tomorrow / This weekend)

│     ├── Choose time (9am / 11am / 2pm / 4pm)

│     └── Confirm → saves to DB + SMS sent

├── 3. Check stylist → END (shows availability from DB)

├── 4. Report an issue

│     ├── Choose type (Bad service / Wrong charge / Other)

│     ├── Describe issue (free text)

│     └── Confirm → saves to leads table

└── 5. Contact support → END (phone number + hours)


---

## Tech Stack

| Layer | Technology |
|---|---|
| USSD gateway | Africa's Talking |
| Backend | Node.js + Express |
| Database | PostgreSQL |
| Session memory | Redis |
| Dashboard | React |
| Auth | JWT |
| Tunnel (dev) | ngrok |

---

## Project Structure

glam-studio/

├── client/                  # React dashboard

│   └── src/

│       ├── pages/

│       │   ├── Login.js

│       │   ├── Appointments.js

│       │   └── Complaints.js

│       └── styles/

│           └── dashboard.css

└── server/                  # Express API + USSD

├── db/

│   ├── pool.js

│   ├── schema.sql

│   └── seed.sql

└── src/

├── routes/

│   ├── ussd.js

│   ├── auth.js

│   └── dashboard.js

└── services/ussd/

├── dispatcher.js

├── i18n.js

├── session.js

└── states/

├── language.js

├── welcome.js

├── prices.js

├── booking.js

├── stylist.js

├── complaint.js

└── support.js

---

## Setup

### 1. Clone the repo
```bash
git clone https://github.com/shanilamalesa/glam-studio.git
cd glam-studio
```

### 2. Install dependencies
```bash
cd server && npm install
cd ../client && npm install
```

### 3. Create the database
```bash
psql -U postgres -c "CREATE DATABASE glam_studio;"
psql -U postgres -d glam_studio -f server/db/schema.sql
psql -U postgres -d glam_studio -f server/db/seed.sql
```

### 4. Set up environment variables
```bash
cd server
cp .env.example .env
# Fill in your values
```

### 5. Start the server
```bash
cd server && npm run dev
```

### 6. Start the dashboard
```bash
cd client && npm start
```

### 7. Start ngrok
```bash
ngrok http 5000
```

Set the ngrok URL as your AT USSD callback: `https://your-url.ngrok-free.app/ussd`

---

## How to Test Each Flow

### Check prices
1. Dial the USSD code
2. Select language
3. Press `1`
4. Prices appear and session ends

### Book appointment
1. Dial the USSD code
2. Select language
3. Press `2`
4. Choose service → stylist → date → time → confirm
5. Check DB: `psql -U postgres -d glam_studio -c "SELECT * FROM appointments;"`

### Report issue
1. Dial the USSD code
2. Select language
3. Press `4`
4. Choose issue type → describe → confirm
5. Check DB: `psql -U postgres -d glam_studio -c "SELECT * FROM leads;"`

### Dashboard
1. Open `http://localhost:3000`
2. Login: `owner@glamstudio.com` / `admin123`
3. View appointments → confirm or cancel
4. View complaints → mark resolved

---

## What I Would Add Next

- SMS appointment reminders via cron job (24hrs before)
- M-Pesa payment integration during booking
- Multi-stylist availability calendar
- WhatsApp bot integration for the same flows
- Voice call fallback option (`9. Call an agent`)

---

## Submission

*"I built a USSD customer support line for Glam Studio hair salon because customers kept calling to ask about prices and bookings — now they self-serve in English or Kiswahili from any phone."*