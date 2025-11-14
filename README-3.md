# 🎨 OASIS V4 Frontend - Next.js 15 Application

Frontend application untuk OASIS V4 Superintelligence Ecosystem dengan integrasi Midtrans Payment Gateway.

## 📋 Features

### ✅ Trinity MOAT
- **DACOO** - Digital Asset Creation & Optimization
- **AEGM** - AI-Enhanced Growth Machine
- **OVS** - Omnichannel Value System

### ✅ Payment Integration
- **Midtrans Gateway** - Production-ready payment system
- **E-Wallet**: GoPay, DANA, OVO, ShopeePay
- **Virtual Account**: BCA, Mandiri, BNI, BRI, Permata
- **QRIS** - Scan & Pay
- **Credit Card** - Visa, Mastercard, JCB

### ✅ Pages
- Landing Page dengan animasi
- Dashboard lengkap dengan navigasi
- Marketplace dengan sistem pembayaran
- Analytics & Reporting
- AI Agents management

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment Variables
Create `.env.local` file:
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://ebextcxcefkqvfctkndu.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Midtrans
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=your_client_key
MIDTRANS_SERVER_KEY=your_server_key
MIDTRANS_IS_PRODUCTION=false

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Run Development Server
```bash
npm run dev
```

Open `http://localhost:3000`

## 📱 Midtrans Setup Guide

### Step 1: Create Midtrans Account
1. Go to https://midtrans.com
2. Sign up for FREE account
3. Choose **Sandbox** for testing

### Step 2: Get API Keys
1. Login to Midtrans Dashboard
2. Go to **Settings** → **Access Keys**
3. Copy:
   - **Client Key** → `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY`
   - **Server Key** → `MIDTRANS_SERVER_KEY`

### Step 3: Configure Webhook (After Deploy)
1. Deploy app to Vercel
2. Get deployment URL (e.g., `https://your-app.vercel.app`)
3. In Midtrans Dashboard:
   - Go to **Settings** → **Configuration**
   - Set **Payment Notification URL**: `https://your-app.vercel.app/api/payment/webhook`
   - Save

### Step 4: Test Payment
```bash
# Use these test cards in Sandbox:
Card Number: 4811 1111 1111 1114
CVV: 123
Exp: 01/25
OTP: 112233
```

## 🏗️ Project Structure

```
front-oasis/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── dashboard/            # Dashboard pages
│   │   └── page.tsx
│   ├── marketplace/          # Marketplace pages
│   │   └── page.tsx
│   └── api/                  # API routes
│       └── payment/
│           ├── create/
│           │   └── route.ts  # Create transaction
│           └── webhook/
│               └── route.ts  # Midtrans webhook
├── components/
│   ├── payment/
│   │   └── MidtransPayment.tsx  # Payment component
│   └── ui/                   # UI components
├── lib/
│   ├── supabase.ts          # Supabase client
│   └── midtrans.ts          # Midtrans functions
├── public/                   # Static assets
├── package.json
└── README.md
```

## 🎯 How Payment Works

### 1. User Flow
```
User clicks "Beli" 
  → Selects payment method (GoPay/DANA/VA/etc)
  → Midtrans Snap popup opens
  → User completes payment
  → Webhook notifies backend
  → Transaction updated in database
```

### 2. Technical Flow
```typescript
// Frontend creates transaction
POST /api/payment/create
  → Returns Snap token
  → Opens Snap popup with token

// User completes payment
  → Midtrans processes payment
  → Sends webhook to /api/payment/webhook
  → Updates transaction status in DB
```

## 🔧 Build & Deploy

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables on Vercel
Add these in Vercel Dashboard → Settings → Environment Variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY`
- `MIDTRANS_SERVER_KEY`
- `MIDTRANS_IS_PRODUCTION` (set to `true` for production)

## 📊 Current Status

### ✅ Completed
- [x] Next.js 15 setup
- [x] TailwindCSS styling
- [x] Landing page
- [x] Dashboard UI
- [x] Marketplace UI
- [x] Midtrans integration (legal-grade)
- [x] Payment webhook handler
- [x] Transaction API
- [x] Supabase integration

### 🔄 In Progress
- [ ] DACOO full implementation
- [ ] AEGM analytics
- [ ] OVS verification
- [ ] AI Agents system

### 📝 Notes
- Payment system is **production-ready**
- Uses Midtrans Snap for secure payment UI
- Supports all major Indonesian payment methods
- Mobile-responsive design
- Dark mode support

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **UI**: React 19, TailwindCSS
- **Backend**: Supabase
- **Payment**: Midtrans
- **Hosting**: Vercel
- **Language**: TypeScript

## 🔐 Security

- Environment variables for sensitive keys
- Signature verification for webhooks
- HTTPS required for production
- CORS configured properly
- Input validation on all endpoints

## 📞 Support

For issues or questions:
- Check Midtrans documentation: https://docs.midtrans.com
- Test in Sandbox mode first
- Verify webhook URL is accessible
- Check browser console for errors

---

**Status**: ✅ Production Ready  
**Last Updated**: 2025-01-11  
**Payment Gateway**: Midtrans (Legal Grade)
