# MATRIN Store - Next.js E-Commerce Platform

A modern, full-featured e-commerce platform for MATRIN home care products built with Next.js 15, Firebase Authentication, and Tailwind CSS.

## Features

- **Customer Storefront**: Product browsing, categories, cart, checkout, orders
- **Admin Dashboard**: Products, orders, inventory, customers, coupons, analytics
- **Authentication**: Email/password + Google OAuth via Firebase
- **Payments**: Razorpay integration
- **Image Management**: Cloudinary integration
- **Real-time Database**: Firebase Realtime Database

## Getting Started

### Prerequisites

- Node.js 18+
- Firebase project with Authentication and Realtime Database enabled
- Razorpay account (for payments)
- Cloudinary account (for image uploads)

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the store.

## Admin Dashboard Access

### Setup Admin Access

1. **Configure Environment Variables**
   ```env
   # In .env.local
   ADMIN_EMAIL=admin@matrin.in
   NEXT_PUBLIC_ADMIN_EMAIL=admin@matrin.in
   ```

2. **Create Admin User in Firebase**
   - Go to Firebase Console → Authentication → Users
   - Add a new user with the email set in `ADMIN_EMAIL`
   - Ensure "Email verified" is enabled for this user

3. **Access Admin Dashboard**
   - Navigate to `/admin/login`
   - Sign in with the admin email and password
   - You'll be redirected to `/admin/dashboard`

### Admin Routes
- `/admin/login` - Admin login page
- `/admin/dashboard` - Main dashboard
- `/admin/products` - Product management
- `/admin/orders` - Order management
- `/admin/inventory` - Inventory tracking
- `/admin/customers` - Customer management
- `/admin/coupons` - Coupon management
- `/admin/notifications` - Notification center
- `/admin/users` - User management
- `/admin/settings` - Site settings

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Yes | Firebase Web API Key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Yes | Firebase Auth Domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Yes | Firebase Project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Yes | Firebase Storage Bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Yes | Firebase Messaging Sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Yes | Firebase App ID |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | Yes | Firebase Admin SDK Service Account |
| `FIREBASE_DATABASE_URL` | Yes | Firebase Realtime Database URL |
| `FIREBASE_PROJECT_ID` | Yes | Firebase Project ID |
| `ADMIN_EMAIL` | Yes | Admin user email (must match Firebase user) |
| `RAZORPAY_KEY_ID` | For payments | Razorpay Key ID |
| `RAZORPAY_KEY_SECRET` | For payments | Razorpay Key Secret |
| `CLOUDINARY_CLOUD_NAME` | For images | Cloudinary Cloud Name |
| `CLOUDINARY_API_KEY` | For images | Cloudinary API Key |
| `CLOUDINARY_API_SECRET` | For images | Cloudinary API Secret |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard pages
│   ├── api/               # API routes
│   ├── products/          # Product pages
│   └── ...                # Other customer pages
├── components/            # React components
├── context/               # React contexts (Auth, Cart, Wishlist)
├── lib/                   # Utilities & Firebase config
├── types/                 # TypeScript types
└── adminApp/              # Admin dashboard React app
```

## Key Commands

```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Production server
npm run lint         # ESLint check
```

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add all environment variables in Vercel dashboard
3. Deploy

### Manual
```bash
npm run build
npm run start
```

## Admin User Management

To add more admin users:
1. Add their email to Firebase Authentication
2. Ensure email is verified
3. Update `ADMIN_EMAIL` to include multiple emails (comma-separated) or create a custom claims system

## Support

For issues and feature requests, please check the GitHub issues page.