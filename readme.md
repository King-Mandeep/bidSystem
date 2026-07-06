# Charity Auction - Real-Time Bidding POC

A Proof of Concept (POC) for a real-time charity auction system built using **React, Node.js, Express, and Socket.io**. This application demonstrates live bid updates across multiple connected clients without requiring page refreshes.

---

## Project Overview

This project was developed to replace manual paper-based and spreadsheet bidding processes with a simple real-time web application.

The system allows multiple users to place bids simultaneously while instantly broadcasting updates to all connected clients.

---

## Features

- Real-time bid updates using Socket.io
- Live highest bid display
- Live bid history
- Instant synchronization across multiple clients
- Input validation
- Empty state handling
- Loading/connection status
- Basic XSS input sanitization
- Accessibility-friendly form labels
- Analytics simulation via console logging
- Responsive corporate dashboard UI

---

## Tech Stack

### Frontend

- React
- Vite
- Socket.io Client
- CSS

### Backend

- Node.js
- Express
- Socket.io
- CORS

---

## Folder Structure

```
charity-auction-poc/

├── backend/
│   ├── socket/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── socket.js
    │   ├── App.jsx
    │   └── App.css
    └── package.json
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

---

### Backend

```bash
cd backend

npm install

npm run dev
```

Server runs on

```
http://localhost:5000
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Application runs on

```
http://localhost:5173
```

---

## Environment Variables

### Backend

Create `.env`

```env
PORT=5000
```

---

### Frontend

Create `.env`

```env
VITE_SOCKET_URL=http://localhost:5000
```

For production:

```env
VITE_SOCKET_URL=https://your-render-url.onrender.com
```

---

## How It Works

1. User enters bidder name.
2. User enters bid amount.
3. Bid is sent to the backend through Socket.io.
4. Backend validates and sanitizes the input.
5. Backend updates the highest bid.
6. Updated auction state is broadcast to all connected clients.
7. Every connected dashboard updates instantly.

---

## Validation

The application prevents:

- Empty bidder names
- Empty bid amounts
- Invalid numbers
- Negative bids

---

## Accessibility

- Semantic HTML
- Labels for all form inputs
- ARIA labels
- Keyboard accessible controls

---

## Security

User input is sanitized before being stored in memory to reduce basic XSS risks.

---

## Analytics

Every successful bid logs:

```
[Analytics] User interacted with Real-Time Bidding POC
```

to simulate telemetry events.

---

## Future Improvements

- MongoDB persistence
- User authentication
- Multiple auction rooms
- Bid timer
- Auction closing logic
- Admin dashboard
- Bid notifications
- Auction history

---

## Author

**Mandeep Tiwari**
