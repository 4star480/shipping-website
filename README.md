# US-NG Shipping Website

A modern, full-featured shipping website for shipping packages from USA to Nigeria. Built with Next.js 14, TypeScript, TailwindCSS, and Prisma.

## Features

- 🚀 **Shipping Calculator** - Real-time cost calculation based on weight, dimensions, and shipping method
- 📦 **Package Tracking** - Track packages with real-time status updates and delivery timeline
- 👤 **User Dashboard** - Manage all your shipments in one place
- 💳 **Payment Integration** - Ready for Stripe payment gateway integration
- 📱 **Responsive Design** - Works seamlessly on all devices
- 🔐 **User Authentication** - Secure registration and login system
- 📊 **Package Management** - View, filter, and manage all your packages

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: Shadcn/ui (Radix UI)
- **Database**: Prisma ORM with SQLite (development)
- **Authentication**: Custom auth with bcrypt
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
cd shipping-website
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:
```bash
npx prisma migrate dev
npx prisma generate
```

4. Create a `.env` file:
```env
DATABASE_URL="file:./dev.db"
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
shipping-website/
├── app/
│   ├── (auth)/          # Authentication pages
│   ├── (dashboard)/     # Protected dashboard pages
│   ├── (public)/         # Public pages
│   └── api/              # API routes
├── components/
│   ├── ui/               # Shadcn UI components
│   ├── layout/           # Header, Footer
│   ├── shipping/         # Shipping-specific components
│   └── forms/            # Form components
├── lib/                  # Utility functions
├── prisma/               # Database schema
└── types/                # TypeScript types
```

## Features Overview

### Public Pages
- **Homepage** - Hero section, features, testimonials, shipping calculator widget
- **Calculator** - Detailed shipping cost calculator
- **Tracking** - Package tracking with timeline
- **Services** - Service offerings
- **Pricing** - Pricing plans
- **About** - Company information

### Dashboard
- **Dashboard** - Overview with stats and recent packages
- **Packages** - Full package management with filters
- **Create Shipment** - Multi-step shipment creation form

### Authentication
- User registration with email/password
- Secure login
- Password hashing with bcrypt

## API Routes

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/packages` - Get user packages
- `POST /api/packages` - Create new package
- `GET /api/tracking/[trackingNumber]` - Track package
- `POST /api/shipping/calculate` - Calculate shipping cost

## Database Schema

- **User** - User accounts
- **Package** - Shipment packages
- **Payment** - Payment records

## Next Steps

1. **Payment Integration**: Integrate Stripe for payment processing
2. **Email Notifications**: Set up email service for tracking updates
3. **Admin Dashboard**: Create admin panel for managing packages
4. **Production Database**: Switch to PostgreSQL for production
5. **Session Management**: Implement proper session/auth with NextAuth.js
6. **File Uploads**: Add support for shipping labels and documents

## License

This project is private and proprietary.

## Support

For support, please contact the development team.
