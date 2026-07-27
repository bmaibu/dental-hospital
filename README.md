# 🦷 Srikanth Dental Hospital - Web Application & Portal System

A modern, full-stack, enterprise-grade dental healthcare management system and patient portal built for **Srikanth Dental Hospital**. The system provides a seamless patient web portal for viewing services, booking appointments, reading dental blogs, exploring treatment success stories, and an interactive admin portal for clinic staff and doctors to manage appointments, patient records, blog articles, team members, and clinic gallery.

---

## 🌟 Key Highlights & Features

### 👨‍⚕️ Patient Portal (Public Website)
* **Interactive Home Page**: Hero presentation, key statistics, service quick-links, featured doctor profiles, emergency banner, patient reviews, and appointment booking CTA.
* **Online Appointment Booking**: Patients can schedule consultations with preferred doctors, select specific services, choose date & time slots, and submit personal details. Generates unique tracking IDs (e.g., `SDH-2026-4892`).
* **Doctors Directory**: Comprehensive list of specialist dentists, including qualifications, specialties, experience, consultation fees, live availability status, and working hours.
* **Services Showcase**: Detailed overview of dental services including Dental Implants, Root Canal Treatments, Orthodontics/Braces, Cosmetic Dentistry, Laser Dentistry, Teeth Whitening, Pediatric Dentistry, and Oral Surgery.
* **Before & After Success Stories**: Visual showcase of treatment outcomes with client testimonials and treatment classifications.
* **Hospital Gallery & Infrastructure**: High-resolution gallery covering clinical ops, state-of-the-art infrastructure, team events, and patient facilities.
* **Dental Blog & Patient Education**: Informative dental care articles, advice, and tips with search and category filtering.
* **Clinic Timings & Working Hours**: Detailed daily schedules, emergency consultation info, and location highlights.
* **Interactive FAQ & Contact**: Accordion-based FAQs, Google Maps integration, contact form, direct phone dialers, and WhatsApp chat link.

---

### 🔐 Admin Management Portal (`/admin`)
* **Secure Authentication**: JWT-based token authentication with bcrypt password encryption and protected routes.
* **Appointment Management**: View all patient appointments with real-time status updates (*Pending*, *Confirmed*, *Completed*, *Cancelled*), filtering by doctor, date, or search term.
* **Doctors Management**: Add, update, or remove doctor profiles, update availability, fee structures, and bio details.
* **Services Management**: Complete CRUD control over dental treatments, pricing, duration, features list, and descriptions.
* **Success Stories & Gallery CMS**: Manage before/after photo comparisons, patient reviews, and upload gallery images.
* **Blog CMS**: Create, edit, and publish dental articles with custom read times, categories, and cover images.
* **Hospital Settings & Analytics**: High-level statistics overview including patient counts, total appointments, website visitors, and active services.

---

### 🛡️ Smart Dual-Database Architecture
* **MongoDB + In-Memory Fallback System**: Automatically connects to MongoDB if `MONGODB_URI` is provided and reachable. If MongoDB is offline or unconfigured, the system seamlessly transitions to a high-performance in-memory JSON data store (`store.js`) with zero setup requirement and zero downtime.

---

## 🛠️ Tech Stack & Technologies

### Frontend (`/client`)
* **Core Framework**: React 18 with TypeScript
* **Build Tool & Bundler**: Vite (Lightning fast HMR dev server and optimized production build)
* **Routing**: React Router DOM v6
* **Styling**: Tailwind CSS, PostCSS, Autoprefixer
* **Icons**: Lucide React
* **Analytics & Charts**: Recharts
* **Real-time Client**: Socket.IO Client
* **HTTP Client**: Axios with request interceptors for JWT authorization
* **UI Micro-Interactions**: Canvas Confetti

### Backend (`/server`)
* **Runtime**: Node.js
* **Web Framework**: Express.js
* **Real-time Engine**: Socket.IO
* **Database / ORM**: MongoDB & Mongoose + Native In-Memory Store Fallback
* **Authentication**: JSON Web Tokens (JWT) & bcryptjs
* **Security & Utilities**: CORS, Dotenv

---

## 📁 Project Directory Structure

```
srikanth-dental-hospital/
├── README.md                      # Comprehensive project documentation
├── .gitignore                     # Git ignore specifications
├── client/                        # React + TypeScript Frontend application
│   ├── index.html                 # HTML Entry point
│   ├── package.json               # Client dependencies & scripts
│   ├── tsconfig.json              # TypeScript configuration
│   ├── vite.config.ts             # Vite configuration with API proxy settings
│   ├── tailwind.config.js         # Custom Tailwind CSS styling setup
│   ├── postcss.config.js          # PostCSS plugins setup
│   └── src/
│       ├── main.tsx               # App mounting point
│       ├── App.tsx                # Main routing & protected route wrapper
│       ├── index.css              # Global styles & Tailwind imports
│       ├── types/                 # TypeScript interfaces (Doctor, Appointment, Service, etc.)
│       │   └── index.ts
│       ├── context/               # AuthContext for user session state
│       │   └── AuthContext.tsx
│       ├── services/              # Axios API service client
│       │   └── api.ts
│       ├── components/            # Reusable UI components
│       │   ├── Navbar.tsx         # Header navigation with mobile drawer & admin badge
│       │   ├── Footer.tsx         # Footer with operating hours & contact info
│       │   ├── DoctorCard.tsx     # Doctor profile presentation card
│       │   ├── ServiceCard.tsx    # Treatment service presentation card
│       │   └── ImageUpload.tsx    # Image upload & URL preview component
│       └── pages/                 # Patient & Admin pages
│           ├── Home.tsx           # Main homepage with hero, features & stats
│           ├── About.tsx          # About hospital, mission, vision & founder
│           ├── DoctorsPage.tsx    # Specialist doctors directory
│           ├── ServicesPage.tsx   # All dental services catalog
│           ├── SuccessStoriesPage.tsx # Patient stories & before/after results
│           ├── GalleryPage.tsx    # Photo gallery & facility tour
│           ├── TimingsPage.tsx    # Working hours & schedule
│           ├── BlogPage.tsx       # Dental care blog & articles
│           ├── ContactPage.tsx    # Contact form & location map
│           ├── FAQPage.tsx        # Frequently asked questions
│           └── admin/             # Admin Management Portal Pages
│               ├── AdminLogin.tsx           # Admin authentication screen
│               ├── AdminDashboardLayout.tsx # Dashboard navigation sidebar & layout
│               ├── DoctorsMgmt.tsx          # Doctor CRUD management
│               ├── ServicesMgmt.tsx         # Services CRUD management
│               ├── SuccessStoriesMgmt.tsx   # Success stories CMS
│               ├── BlogsMgmt.tsx            # Blog articles CMS
│               └── GalleryMgmt.tsx          # Gallery CMS
│
└── server/                        # Node.js + Express REST API Backend
    ├── index.js                   # Main Express server entry point & Socket.IO init
    ├── package.json               # Server dependencies & scripts
    ├── config/                    # Database connection config
    │   └── db.js                  # MongoDB connection & fallback handler
    ├── middleware/                # Express middleware
    │   └── auth.js                # JWT verification & admin guard middleware
    ├── routes/                    # REST API route handlers
    │   ├── authRoutes.js          # Authentication & User management (/api/auth)
    │   ├── doctorRoutes.js        # Doctor management (/api/doctors)
    │   ├── serviceRoutes.js       # Dental services (/api/services)
    │   ├── appointmentRoutes.js   # Booking & appointment management (/api/appointments)
    │   ├── successStoryRoutes.js  # Success stories (/api/success-stories)
    │   ├── blogRoutes.js          # Blog post CRUD (/api/blogs)
    │   ├── galleryRoutes.js       # Gallery management (/api/gallery)
    │   ├── settingRoutes.js       # Hospital settings (/api/settings)
    │   └── reportRoutes.js        # Analytics & reports (/api/reports)
    ├── utils/                     # Helper modules
    │   └── socket.js              # Socket.IO emitter utility
    └── data/                      # Initial data & in-memory fallback store
        └── store.js               # High-performance in-memory database store
```

---

## 🔑 Default Admin Credentials

To access the **Admin Management Portal**, navigate to `/admin` or click on **Admin Portal** in the navigation bar.

| Field | Value |
| :--- | :--- |
| **Login URL** | `http://localhost:3000/admin/login` |
| **Admin Email** | `admin@srikanthdental.com` |
| **Admin Password** | `Admin@12345` |
| **Manager Email** | `manager@srikanthdental.com` |

---

## 📡 REST API Reference

### 🔐 Auth Routes (`/api/auth`)
* `POST /api/auth/login` - Authenticate admin user & receive JWT token
* `GET /api/auth/me` - Get logged-in user details
* `GET /api/auth/users` - Get all users (Admin only)
* `POST /api/auth/users` - Create new admin user (Admin only)
* `PUT /api/auth/change-password` - Change account password

### 📅 Appointment Routes (`/api/appointments`)
* `POST /api/appointments` - Book new appointment (Public)
* `GET /api/appointments` - Fetch appointments list with filters (Admin only)
* `GET /api/appointments/stats` - Fetch appointment statistics (Admin only)
* `PUT /api/appointments/:id` - Update appointment status or details (Admin only)
* `DELETE /api/appointments/:id` - Cancel or delete appointment (Admin only)

### 👨‍⚕️ Doctor Routes (`/api/doctors`)
* `GET /api/doctors` - Get list of doctors
* `GET /api/doctors/:id` - Get doctor profile details
* `POST /api/doctors` - Create doctor profile (Admin only)
* `PUT /api/doctors/:id` - Update doctor profile (Admin only)
* `DELETE /api/doctors/:id` - Delete doctor profile (Admin only)

### 🦷 Service Routes (`/api/services`)
* `GET /api/services` - Get list of dental services
* `GET /api/services/:slug` - Get service by slug
* `POST /api/services` - Add new service (Admin only)
* `PUT /api/services/:id` - Update service details (Admin only)
* `DELETE /api/services/:id` - Remove service (Admin only)

### 📝 Blog Routes (`/api/blogs`)
* `GET /api/blogs` - Get published blog articles
* `GET /api/blogs/admin` - Get all blog articles (Admin only)
* `GET /api/blogs/:slug` - Get article details by slug
* `POST /api/blogs` - Create blog post (Admin only)
* `PUT /api/blogs/:id` - Update blog post (Admin only)
* `DELETE /api/blogs/:id` - Delete blog post (Admin only)

### 🏆 Success Stories & Gallery Routes
* `GET /api/success-stories` - Fetch before/after success stories
* `POST /api/success-stories` - Create success story (Admin only)
* `GET /api/gallery` - Get hospital gallery images
* `POST /api/gallery` - Add image to gallery (Admin only)
* `GET /api/health` - API Health check status endpoint

---

## ⚡ Quick Start & Setup Guide

### 📋 Prerequisites
* **Node.js**: v18.0.0 or higher
* **npm**: v9.0.0 or higher
* **Git**: Installed on your system

### 1️⃣ Installation

Clone the repository to your local machine:
```bash
git clone https://github.com/bmaibu/dental-hospital.git
cd dental-hospital
```

Install dependencies for the backend server:
```bash
cd server
npm install
```

Install dependencies for the frontend client:
```bash
cd ../client
npm install
```

---

### 2️⃣ Environment Configuration (Optional)

Create a `.env` file in the `server` directory if you wish to connect to a custom MongoDB instance or change ports:

```env
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/srikanth_dental
JWT_SECRET=srikanth_dental_secret_key_2026
```
> *Note: If `MONGODB_URI` is omitted or MongoDB is not running locally, the server automatically uses the built-in fallback store without crashing.*

---

### 3️⃣ Running the Application

#### Start Backend Server:
```bash
cd server
npm run dev
```
*The server will start running at:* `http://localhost:5001`

#### Start Frontend Client (in a new terminal):
```bash
cd client
npm run dev
```
*The web client will start running at:* `http://localhost:3000`

---

## 🌐 Deployment to Render.com

This repository includes a `render.yaml` Blueprint file for automatic 1-click deployment on Render!

### Option A: Render Blueprints (Recommended - 1-Click)

1. Log into your [Render Dashboard](https://dashboard.render.com).
2. Click **New +** -> **Blueprint**.
3. Connect your GitHub repository (`https://github.com/bmaibu/dental-hospital.git`).
4. Render will automatically detect `render.yaml` and provision both:
   * **Web Service**: Node.js Backend API
   * **Static Site**: React Vite Frontend
5. Click **Apply**. Render will automatically build, deploy, and link both services!

---

### Option B: Manual Setup on Render

#### 1. Deploy Backend Web Service:
* **Service Type**: Web Service
* **Name**: `srikanth-dental-server`
* **Root Directory**: `server`
* **Build Command**: `npm install`
* **Start Command**: `npm start`
* **Environment Variables**:
  * `NODE_ENV` = `production`
  * `JWT_SECRET` = `your_secret_key`
  * `MONGODB_URI` = *(Optional: MongoDB Atlas URI)*

#### 2. Deploy Frontend Static Site:
* **Service Type**: Static Site
* **Name**: `srikanth-dental-client`
* **Root Directory**: `client`
* **Build Command**: `npm install && npm run build`
* **Publish Directory**: `dist`
* **Redirect / Rewrite Rules**:
  * Source: `/*` -> Destination: `/index.html` (Action: Rewrite)
* **Environment Variables**:
  * `VITE_API_URL` = `https://<your-backend-name>.onrender.com/api`

---

## 📄 License & Attribution

Developed for **Srikanth Dental Hospital**. All rights reserved.

