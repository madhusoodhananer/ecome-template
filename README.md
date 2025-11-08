# 🛍️ Enterprise E-Commerce Template

A modern, scalable, and enterprise-level e-commerce template built with React, Vite, and TypeScript. This template provides a complete foundation for building production-ready e-commerce applications with best practices, modern UI/UX, and enterprise-grade architecture.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue)
![Vite](https://img.shields.io/badge/Vite-5.0.8-purple)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🎯 Core Features
- **🛒 Complete Shopping Experience** - Product browsing, detailed views, cart management, and checkout flow
- **🔐 User Authentication** - Login, signup, and profile management with persistent sessions
- **🔍 Full-Text Search** - Advanced search functionality with autocomplete and suggestions
- **📱 Responsive Design** - Mobile-first approach, works seamlessly on all devices
- **🎨 Modern UI/UX** - Beautiful, professional interface with smooth animations
- **💰 Indian Rupee Support** - All prices displayed in INR (₹) with proper formatting

### 🚀 Technical Features
- ⚡️ **Fast Development** - Vite for instant HMR and optimized builds
- 🎭 **Smooth Animations** - Framer Motion for professional transitions
- 🔒 **Type Safety** - Full TypeScript support with strict mode
- 🗂️ **State Management** - Zustand for lightweight, scalable state management
- 🧭 **Routing** - React Router with protected routes
- 🎨 **Styling** - Tailwind CSS with custom design system
- 📦 **48 Products** - Pre-loaded with diverse product catalog
- 🏷️ **12 Categories** - Electronics, Clothing, Home & Garden, Sports, Books, Toys, Beauty & Health, Automotive, Pet Supplies, Food & Beverages, Jewelry, Musical Instruments

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git

### Installation

```bash
# Clone the repository
git clone git@github.com:madhusoodhananer/ecome-template.git

# Navigate to the project directory
cd ecom-template

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 📁 Project Structure

```
ecom-template/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx      # Navigation header with search and user menu
│   │   ├── Footer.tsx      # Footer component
│   │   ├── Navigation.tsx  # Navigation menu with dropdowns
│   │   ├── ProductCard.tsx # Product card component
│   │   ├── Hero.tsx        # Hero section component
│   │   ├── SearchBar.tsx   # Search overlay component
│   │   └── ProtectedRoute.tsx # Route protection wrapper
│   ├── pages/              # Page components
│   │   ├── Home.tsx        # Homepage with featured products
│   │   ├── Products.tsx    # Product listing with filters
│   │   ├── ProductDetail.tsx # Product detail page
│   │   ├── Cart.tsx        # Shopping cart page
│   │   ├── Checkout.tsx    # Checkout page
│   │   ├── Login.tsx       # Login page
│   │   ├── Signup.tsx      # Signup page
│   │   ├── Profile.tsx     # User profile page
│   │   └── SearchResults.tsx # Search results page
│   ├── store/              # State management
│   │   ├── cartStore.ts    # Shopping cart state
│   │   └── authStore.ts    # Authentication state
│   ├── utils/              # Utility functions
│   │   ├── data.ts         # Product and category data
│   │   ├── helpers.ts      # Helper functions (price formatting, etc.)
│   │   └── search.ts       # Search functionality
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts        # Shared types and interfaces
│   ├── styles/             # Global styles
│   │   └── index.css       # Tailwind CSS and custom styles
│   ├── App.tsx             # Main app component with routing
│   └── main.tsx            # Application entry point
├── public/                 # Static assets
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── vite.config.ts         # Vite configuration
└── README.md             # This file
```

## 🎨 Key Components

### Authentication System
- **Login/Signup** - Complete authentication flow with form validation
- **Profile Management** - Edit user profile information
- **Protected Routes** - Secure pages that require authentication
- **Session Persistence** - Users stay logged in across page refreshes

### Shopping Features
- **Product Catalog** - Browse 48 products across 12 categories
- **Product Details** - Detailed product pages with image gallery
- **Shopping Cart** - Add, remove, and update quantities
- **Checkout Flow** - Complete checkout process with form validation
- **Search** - Full-text search across products, categories, and tags

### UI Components
- **Responsive Header** - Navigation with search and user menu
- **Product Cards** - Beautiful product cards with hover effects
- **Animations** - Smooth transitions using Framer Motion
- **Mobile Menu** - Hamburger menu for mobile devices

## 🔑 Demo Credentials

The application includes demo accounts for testing:

| User | Email | Password |
|------|-------|----------|
| Demo User | demo@example.com | demo123 |
| Admin User | admin@example.com | admin123 |
| Test User | user@example.com | user123 |
| John Doe | john@example.com | john123 |

You can use the "Quick Login" feature on the login page to auto-fill credentials.

## 🛠️ Tech Stack

### Core
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server

### UI & Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

### State Management & Routing
- **Zustand** - Lightweight state management
- **React Router** - Client-side routing

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📦 Product Catalog

The template includes 48 products across 12 categories:

- **Electronics** - Headphones, Smart Watches, Laptops, TVs, Keyboards, Mice, Drones
- **Clothing** - Jackets, T-Shirts, Jeans, Coats, Sneakers
- **Home & Garden** - Sofas, Beds, Coffee Makers, Garden Tools, Plants
- **Sports** - Yoga Mats, Running Shoes, Basketballs, Tennis Rackets, Dumbbells, Helmets
- **Books** - Programming, Business, Design books
- **Toys** - LEGO Sets, RC Cars, Board Games
- **Beauty & Health** - Skincare Sets, Toothbrushes, Fitness Trackers
- **Automotive** - Car Accessories
- **Pet Supplies** - Dog Food, Cat Scratching Posts, Leashes
- **Food & Beverages** - Coffee Beans, Tea Collections
- **Jewelry** - Necklaces, Watches, Rings
- **Musical Instruments** - Guitars, Pianos, Drums

## 🔍 Search Functionality

The search feature supports:
- **Full-text search** across product names, descriptions, categories, and tags
- **Relevance scoring** - Results sorted by relevance
- **Autocomplete suggestions** - Real-time suggestions as you type
- **Fuzzy matching** - Finds products even with partial matches

## 💰 Currency

All prices are displayed in **Indian Rupees (INR)** with proper formatting. The currency formatter uses Indian locale formatting.

## 🎯 Features in Detail

### Product Management
- Filter products by category
- Sort by price, rating, name
- View product details with image gallery
- Add products to cart with quantity selection

### Shopping Cart
- Add/remove items
- Update quantities
- View total price with tax calculation
- Clear cart functionality

### Checkout Process
- Shipping information form
- Payment information form
- Order summary
- Form validation

### User Authentication
- Email/password authentication
- Profile management
- Session persistence
- Protected routes

### Search
- Real-time search suggestions
- Full-text search across all product fields
- Search results page with filters
- Keyboard navigation support

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` directory.

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

### Deploy to GitHub Pages

```bash
# Build the project
npm run build

# Deploy using gh-pages
npm install --save-dev gh-pages
npm run deploy
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [React](https://react.dev/) - UI library
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Zustand](https://github.com/pmndrs/zustand) - State management
- [React Router](https://reactrouter.com/) - Routing library
- [Lucide](https://lucide.dev/) - Icon library

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ using React, Vite, and TypeScript**
