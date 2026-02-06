# Incyte Uganda - Home of Quality

A comprehensive photography and videography company management system with Supabase backend.

**CEO:** Patrick Musaazi  
**Contact:** +256 705 298449 (Mobile Money)

## 🚀 Quick Start

### Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```
Visit: http://localhost:3000

### Backend (Supabase + Express)
```bash
cd backend
npm install
cp .env.example .env
# Add your Supabase credentials to .env
npm run dev
```
API: http://localhost:3001

## 📋 Features

- **Photography & Videography Portfolio** - Professional media galleries
- **Finance Management** - Invoices, payments, expenses
- **Customer Management (CRM)** - Client profiles and projects
- **HR Management** - Employee records and payroll
- **Authentication** - Secure user management
- **Admin Dashboard** - Complete system administration

## 🛠 Technology Stack

### Frontend
- Next.js 14 with TypeScript
- TailwindCSS for styling
- Responsive design

### Backend
- Node.js with Express
- Supabase (PostgreSQL)
- JWT authentication
- Row Level Security (RLS)

### Database
- PostgreSQL via Supabase
- Real-time subscriptions
- Automatic backups

## 📁 Project Structure

```
incyte-uganda/
├── frontend/          # Next.js application
├── backend/           # Express API server
├── database/          # Supabase schemas
├── media/            # Media assets
├── config/           # Configuration files
└── deployment/       # Deployment scripts
```

## 🔧 Setup Instructions

### 1. Supabase Setup
1. Create a new project at [supabase.com](https://supabase.com)
2. Run the SQL schema from `database/supabase-schema.sql`
3. Get your project URL and keys from Settings > API

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
# Add your Supabase credentials:
SUPABASE_URL=your-project-url
SUPABASE_ANON_KEY=your-anon-key
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel
```

### Backend (Railway/Render)
Deploy the backend to Railway, Render, or any Node.js hosting service.

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project

### Finance
- `GET /api/invoices` - Get all invoices
- `POST /api/invoices` - Create new invoice

### Clients
- `GET /api/clients` - Get all clients
- `POST /api/clients` - Add new client

## 🔐 Security

- JWT-based authentication
- Row Level Security (RLS) in Supabase
- CORS protection
- Input validation
- Password hashing

## 📱 Mobile Money Integration

Mobile money payments can be integrated through:
- MTN Mobile Money API
- Airtel Money API
- Uganda payment gateways

---

**© 2024 Incyte Uganda - Home of Quality. All rights reserved.**
