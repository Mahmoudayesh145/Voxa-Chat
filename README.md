# Voxa Chat

A full-stack real-time chat application built with the MERN Stack and Socket.io. Voxa Chat enables instant messaging, file sharing, secure authentication, online presence tracking, and administrative user management.

Live Demo: https://chat-app-one-henna-95.vercel.app

---

## Overview

Voxa Chat is a real-time messaging platform that allows users to communicate instantly, share files and images, manage their profiles, and interact through a responsive web interface. The application also includes an administrative dashboard for managing users and maintaining the platform.

---

## Features

### Real-Time Messaging

- Instant message delivery using Socket.io
- Live conversation updates without page refresh

### File and Image Sharing

- Upload and send images, PDFs, Word documents, and other file types
- Inline image previews
- Downloadable file attachments

### Online Presence

- Display currently online users in real time

### Authentication and Security

- JWT-based authentication
- Secure httpOnly cookies
- Password hashing using bcrypt
- Protected API routes with Arcjet

### User Profiles

- Upload custom profile pictures using Cloudinary
- Update username, email, and password
- Automatically generated default avatars

### Administrative Dashboard

- View all registered users
- Block and unblock user accounts
- Delete users and their associated message history

### Email Notifications

- Automated welcome emails for newly registered users
- Responsive HTML email templates powered by Resend

### Responsive Design

- Optimized for desktop, tablet, and mobile devices

---

## Technology Stack

### Frontend

| Technology       | Purpose                 |
| ---------------- | ----------------------- |
| React 19         | User Interface          |
| Zustand          | State Management        |
| Axios            | HTTP Client             |
| Socket.io Client | Real-Time Communication |
| Tailwind CSS     | Styling                 |
| DaisyUI          | UI Components           |
| Framer Motion    | Animations              |
| GSAP             | Advanced Animations     |
| React Router v7  | Client-Side Routing     |

### Backend

| Technology            | Purpose                    |
| --------------------- | -------------------------- |
| Node.js               | Runtime Environment        |
| Express 5             | REST API                   |
| Socket.io             | Real-Time Communication    |
| MongoDB               | Database                   |
| Mongoose              | ODM                        |
| JSON Web Tokens (JWT) | Authentication             |
| bcrypt                | Password Security          |
| Cloudinary            | Media Storage              |
| Arcjet                | Security and Rate Limiting |
| Resend                | Email Service              |
| Multer                | File Upload Handling       |

### Infrastructure

| Service       | Purpose          |
| ------------- | ---------------- |
| Vercel        | Frontend Hosting |
| Railway       | Backend Hosting  |
| MongoDB Atlas | Database Hosting |
| Cloudinary    | File Storage     |

---

## Project Structure

```text
Voxa-Chat/
├── src/
│   ├── components/
│   ├── pages/
│   ├── stores/
│   └── lib/
│
├── Backend/
│   └── src/
│       ├── controllers/
│       ├── routes/
│       ├── models/
│       ├── middleware/
│       ├── lib/
│       └── emails/
│
├── railway.json
├── vercel.json
└── README.md
```

---

## API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint          | Description                |
| ------ | ----------------- | -------------------------- |
| POST   | `/signup`         | Register a new user        |
| POST   | `/login`          | Authenticate a user        |
| POST   | `/logout`         | Logout the current user    |
| GET    | `/check`          | Verify the current session |
| PATCH  | `/update-profile` | Update user information    |
| POST   | `/upload-avatar`  | Upload a profile picture   |

### Messages (`/api/messages`)

| Method | Endpoint    | Description                              |
| ------ | ----------- | ---------------------------------------- |
| GET    | `/users`    | Retrieve available users                 |
| GET    | `/:id`      | Get conversation history                 |
| POST   | `/send/:id` | Send a message with optional attachments |

### Administration (`/api/admin`)

| Method | Endpoint      | Description                        |
| ------ | ------------- | ---------------------------------- |
| POST   | `/login`      | Admin login                        |
| POST   | `/logout`     | Admin logout                       |
| GET    | `/check-auth` | Verify admin session               |
| GET    | `/users`      | Retrieve all users                 |
| PATCH  | `/block/:id`  | Block or unblock a user            |
| DELETE | `/delete/:id` | Delete a user and related messages |

---

## Getting Started

### Prerequisites

- Node.js v18 or higher
- MongoDB Atlas account
- Cloudinary account
- Resend account
- Arcjet account

### Installation

#### Clone the repository

```bash
git clone https://github.com/Mahmoudayesh145/Voxa-Chat.git
cd Voxa-Chat
```

#### Install dependencies

```bash
npm install
```

#### Configure environment variables

Create a `.env` file inside:

```text
Backend/src/.env
```

Add the required MongoDB, JWT, Cloudinary, Arcjet, and Resend credentials.

#### Start the backend server

```bash
node Backend/src/Server.js
```

#### Start the frontend application

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

---

## Deployment

The application is deployed across separate services to support persistent WebSocket connections.

| Component     | Platform      |
| ------------- | ------------- |
| Frontend      | Vercel        |
| Backend       | Railway       |
| Database      | MongoDB Atlas |
| Media Storage | Cloudinary    |

### Production URLs

Frontend:

```text
https://chat-app-one-henna-95.vercel.app
```

Backend:

```text
https://voxa-chat-backend-production.up.railway.app
```

---

## Author

Mahmoud Salem

GitHub: https://github.com/Mahmoudayesh145
