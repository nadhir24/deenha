# DEENHA E-Commerce Codebase Documentation

**Generated:** 2026-05-05  
**Project:** DEENHA - Premium Modest Fashion E-Commerce Platform  
**Tech Stack:** React + TypeScript + Vite + Supabase + TailwindCSS

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Core Features](#core-features)
6. [Data Models](#data-models)
7. [Context Providers](#context-providers)
8. [Routing](#routing)
9. [Internationalization](#internationalization)
10. [State Management](#state-management)
11. [API Integration](#api-integration)
12. [Key Components](#key-components)
13. [Hooks](#hooks)
14. [Build & Development](#build--development)
15. [Environment Variables](#environment-variables)
16. [Database Schema](#database-schema)
17. [Testing](#testing)
18. [Deployment](#deployment)

---

## 🎯 Project Overview

**DEENHA** is a premium modest fashion e-commerce platform specializing in:
- Scarves (Hijab)
- Dresses
- Bergo
- Prayer Sets (Mukena)
- Hampers

**Brand Identity:**
- Location: Bandung, Indonesia
- Focus: Elegant, Syar'i (Islamic-compliant) fashion
- Target: Muslim women seeking premium modest wear
- Multi-language support: Indonesian, English, French, Chinese

**Contact:**
- WhatsApp: +6281919234222
- Instagram: @deenha.official
- TikTok: @deenha.id
- Shopee: deenha
- Tokopedia: deenha

---

## 🏗️ Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    React SPA (Vite)                     │
├─────────────────────────────────────────────────────────┤
│  Context Providers (Auth, Cart, Wishlist, Theme, i18n) │
├─────────────────────────────────────────────────────────┤
│              React Router (Client-side)                 │
├─────────────────────────────────────────────────────────┤
│         Components (Pages, Layout, Shop, Admin)         │
├─────────────────────────────────────────────────────────┤
│              Supabase Client (Backend)                  │
│  - Authentication                                       │
│  - PostgreSQL Database                                  │
│  - Storage (Images/Assets)                              │
│  - Real-time subscriptions                              │
└─────────────────────────────────────────────────────────┘
```

### Design Patterns

1. **Context API** - Global state management (Cart, Wishlist, Auth, Theme)
2. **Custom Hooks** - Reusable logic (useProducts, useFAQs, useJournals, etc.)
3. **Lazy Loading** - Code splitting for pages
4. **Protected Routes** - Role-based access control (Admin/Employee)
5. **Error Boundaries** - Graceful error handling
6. **Responsive Design** - Mobile-first approach with TailwindCSS

---

## 🛠️ Tech Stack

### Frontend
- **React 18.2** - UI library
- **TypeScript 5.2** - Type safety
- **Vite 5.0** - Build tool & dev server
- **React Router 6.21** - Client-side routing
- **TailwindCSS 3.4** - Utility-first CSS
- **Framer Motion 11.0** - Animations

### Backend & Services
- **Supabase 2.93** - Backend-as-a-Service
  - PostgreSQL database
  - Authentication
  - Storage
  - Real-time subscriptions
- **Vercel Analytics 2.0** - Analytics

### Internationalization
- **i18next 25.8** - Translation framework
- **react-i18next 16.5** - React bindings
- **i18next-browser-languagedetector 8.2** - Auto language detection

### SEO & Meta
- **react-helmet-async 2.0** - Dynamic meta tags
- **DOMPurify 3.3** - XSS protection

### Testing
- **Vitest 4.1** - Unit testing
- **@testing-library/react 16.3** - Component testing
- **@testing-library/user-event 14.6** - User interaction testing
- **jsdom 29.0** - DOM simulation

### Development Tools
- **ESLint 8.45** - Linting
- **PostCSS 8.4** - CSS processing
- **Autoprefixer 10.4** - CSS vendor prefixes
- **Sharp 0.34** - Image optimization

---

## 📁 Project Structure

```
deenha/
├── public/                      # Static assets
│   ├── images/                  # Product images
│   └── assets/                  # Brand assets (logo, etc.)
│
├── src/
│   ├── components/              # React components
│   │   ├── admin/              # Admin dashboard components
│   │   │   ├── FAQManager.tsx
│   │   │   ├── InstagramManager.tsx
│   │   │   ├── JournalManager.tsx
│   │   │   ├── OrderManager.tsx
│   │   │   ├── ProductManager.tsx
│   │   │   └── SiteEditor.tsx
│   │   │
│   │   ├── common/             # Shared components
│   │   │   ├── ErrorBoundary.tsx
│   │   │   ├── PromoPopup.tsx
│   │   │   └── RamadanPopup.tsx
│   │   │
│   │   ├── floating/           # Floating UI elements
│   │   │   └── WhatsAppButton.tsx
│   │   │
│   │   ├── home/               # Homepage sections
│   │   │   ├── Benefits.tsx
│   │   │   ├── BrandStory.tsx
│   │   │   ├── Categories.tsx
│   │   │   ├── CollectionHighlight.tsx
│   │   │   ├── FeaturedProducts.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── HomeCollections.tsx
│   │   │   ├── InstagramFeed.tsx
│   │   │   └── ShopSection.tsx
│   │   │
│   │   ├── layout/             # Layout components
│   │   │   ├── AnnouncementBar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── LanguageSelector.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   │
│   │   ├── shop/               # Shop/Cart components
│   │   │   ├── CartDrawer.tsx
│   │   │   ├── FilterSidebar.tsx
│   │   │   ├── ProductCard.tsx
│   │   │   └── SortDropdown.tsx
│   │   │
│   │   ├── ui/                 # UI components
│   │   │   └── QuickViewModal.tsx
│   │   │
│   │   ├── ScrollToTop.tsx     # Scroll restoration
│   │   └── SEOHead.tsx         # SEO meta tags
│   │
│   ├── context/                # React Context providers
│   │   ├── AuthContext.tsx     # Authentication state
│   │   ├── CartContext.tsx     # Shopping cart state
│   │   ├── NotificationContext.tsx  # Toast notifications
│   │   ├── ThemeContext.tsx    # Dark/Light theme
│   │   └── WishlistContext.tsx # Wishlist state
│   │
│   ├── data/                   # Static data & types
│   │   ├── faqs.ts            # FAQ data
│   │   ├── journals.ts        # Blog/journal data
│   │   ├── products.ts        # Product catalog
│   │   └── siteSettings.ts    # Site configuration
│   │
│   ├── hooks/                  # Custom React hooks
│   │   ├── useFAQs.ts         # FAQ data fetching
│   │   ├── useFormatPrice.ts  # Currency formatting
│   │   ├── useHashScroll.ts   # Hash navigation
│   │   ├── useInstagram.ts    # Instagram feed
│   │   ├── useJournals.ts     # Journal/blog data
│   │   ├── useProducts.ts     # Product data fetching
│   │   ├── useSiteSettings.ts # Site settings
│   │   └── useTikTokLive.ts   # TikTok live status
│   │
│   ├── i18n/                   # Internationalization
│   │   ├── config.ts          # i18next configuration
│   │   └── locales/           # Translation files
│   │       ├── en.json        # English
│   │       ├── id.json        # Indonesian
│   │       ├── fr.json        # French
│   │       └── zh.json        # Chinese
│   │
│   ├── lib/                    # Utility libraries
│   │   ├── currency.ts        # Currency conversion
│   │   ├── images.ts          # Image optimization
│   │   └── supabase.ts        # Supabase client
│   │
│   ├── pages/                  # Page components
│   │   ├── AboutPage.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── ContactPage.tsx
│   │   ├── FAQPage.tsx
│   │   ├── JournalDetailsPage.tsx
│   │   ├── JournalPage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── MaintenancePage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── ProductDetailsPage.tsx
│   │   ├── RamadanPage.tsx
│   │   ├── ReturnsPage.tsx
│   │   ├── ShippingPage.tsx
│   │   ├── ShopPage.tsx
│   │   ├── SizeGuidePage.tsx
│   │   └── WishlistPage.tsx
│   │
│   ├── test/                   # Test setup
│   │   └── setup.ts
│   │
│   ├── App.tsx                 # Root component
│   ├── main.tsx               # Entry point
│   ├── index.css              # Global styles
│   └── vite-env.d.ts          # Vite type definitions
│
├── scripts/                    # Build scripts
│   └── generate_sitemap.js    # Sitemap generation
│
├── supabase/                   # Supabase migrations
│
├── .env.example               # Environment template
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── tailwind.config.js         # TailwindCSS config
├── vite.config.ts             # Vite config
└── vercel.json                # Vercel deployment config
```

---

## 🎨 Core Features

### 1. **E-Commerce Functionality**
- Product catalog with filtering & sorting
- Shopping cart with persistent storage
- Wishlist functionality
- Product variants (size, color)
- Quick view modal
- Multi-currency support (IDR, USD, EUR, CNY)

### 2. **Multi-Language Support**
- 4 languages: Indonesian (default), English, French, Chinese
- Auto-detection based on browser settings
- Persistent language preference
- Translated product names, descriptions, categories

### 3. **Authentication & Authorization**
- Supabase Auth integration
- Role-based access control (Admin, Employee)
- Protected admin routes
- Session persistence with fallback to memory storage

### 4. **Admin Dashboard**
- Product management (CRUD)
- Order management
- FAQ management
- Journal/blog management
- Instagram feed management
- Site settings editor

### 5. **Content Management**
- Blog/Journal system with slug-based routing
- FAQ system
- Instagram feed integration
- TikTok live status indicator

### 6. **SEO Optimization**
- Dynamic meta tags (react-helmet-async)
- JSON-LD structured data (Organization schema)
- Sitemap generation
- Semantic HTML

### 7. **UI/UX Features**
- Dark/Light theme toggle
- Responsive design (mobile-first)
- Lazy loading for performance
- Smooth animations (Framer Motion)
- Error boundaries for graceful failures
- Loading states & skeletons
- Toast notifications

### 8. **Marketing Features**
- Promotional popups
- Seasonal campaigns (Ramadan)
- WhatsApp integration
- Social media links
- Announcement bar

---

## 📊 Data Models

### Product Interface

```typescript
interface Product {
    id: number;
    name: string;
    name_en?: string;
    name_id?: string;
    name_fr?: string;
    name_zh?: string;
    price: number;
    originalPrice?: number;
    image: string;
    category: 'Scarves' | 'Dresses' | 'Bergo' | 'Pray Set' | 'Hampers';
    category_en?: string;
    category_id?: string;
    category_fr?: string;
    category_zh?: string;
    size: string[];
    color: string;
    colorHex: string;
    badge?: 'new' | 'bestseller' | 'sale';
    soldCount?: number;
    stock?: number;
    description?: string;
    description_en?: string;
    description_id?: string;
    description_fr?: string;
    description_zh?: string;
    variants?: {
        name: string;
        color: string;
        colorHex: string;
        image: string;
        stock?: number;
    }[];
}
```

### CartItem Interface

```typescript
interface CartItem extends Product {
    selectedSize: string;
    selectedColor: string;
    quantity: number;
}
```

### User Roles

```typescript
type UserRole = 'admin' | 'employee' | 'customer';
```

---

## 🔄 Context Providers

### 1. **AuthContext**
- Manages user authentication state
- Supabase session handling
- Role-based permissions
- Login/logout functionality

### 2. **CartContext**
- Shopping cart state management
- Add/remove items
- Quantity updates
- Cart total calculation
- Persistent storage (localStorage with fallback)
- Cart drawer visibility

**Key Methods:**
```typescript
{
    cartItems: CartItem[];
    addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
    removeFromCart: (index: number) => void;
    clearCart: () => void;
    cartTotal: number;
    cartCount: number;
    isCartOpen: boolean;
    setIsCartOpen: (isOpen: boolean) => void;
}
```

### 3. **WishlistContext**
- Wishlist state management
- Add/remove products
- Persistent storage

### 4. **ThemeContext**
- Dark/Light mode toggle
- System preference detection
- Persistent theme preference

### 5. **NotificationContext**
- Toast notification system
- Success/error/info messages
- Auto-dismiss functionality

---

## 🗺️ Routing

### Public Routes
- `/` - Homepage
- `/shop` - Product catalog
- `/product/:id` - Product details
- `/about` - About page
- `/faq` - FAQ page
- `/journal` - Blog listing
- `/journal/:slug` - Blog post
- `/contact` - Contact page
- `/shipping` - Shipping info
- `/returns` - Returns policy
- `/size-guide` - Size guide
- `/wishlist` - Wishlist
- `/ramadan` - Seasonal campaign

### Protected Routes (Admin/Employee only)
- `/admin` - Admin dashboard
- `/login` - Login page (redirects if authenticated)

### Error Routes
- `*` - 404 Not Found page

### Maintenance Mode
- Controlled by `isMaintenanceMode` flag in `App.tsx`
- Bypass with `?bypass=true` query parameter

---

## 🌍 Internationalization

### Configuration
- **Framework:** i18next + react-i18next
- **Default Language:** Indonesian (id)
- **Supported Languages:** id, en, fr, zh
- **Detection Order:** querystring → cookie → localStorage → navigator → htmlTag

### Translation Files Location
```
src/i18n/locales/
├── id.json  # Indonesian
├── en.json  # English
├── fr.json  # French
└── zh.json  # Chinese
```

### Usage Example
```typescript
import { useTranslation } from 'react-i18next';

const { t, i18n } = useTranslation();

// Translate
t('nav.home')

// Change language
i18n.changeLanguage('en')
```

### Product Translation Pattern
Products support multi-language fields:
- `name`, `name_en`, `name_id`, `name_fr`, `name_zh`
- `description`, `description_en`, `description_id`, `description_fr`, `description_zh`
- `category`, `category_en`, `category_id`, `category_fr`, `category_zh`

---

## 🔧 State Management

### Local State
- Component-level state with `useState`
- Form state management

### Global State (Context API)
- **Auth:** User session, roles, permissions
- **Cart:** Shopping cart items, totals
- **Wishlist:** Saved products
- **Theme:** Dark/Light mode preference
- **Notifications:** Toast messages

### Persistent State
- **localStorage** for cart, wishlist, theme, language
- **Fallback to memory** if localStorage blocked
- **Supabase** for user sessions

---

## 🔌 API Integration

### Supabase Client Configuration

```typescript
// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        storage: safeStorage,  // localStorage with memory fallback
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
    },
});
```

### Database Tables (Inferred from SQL files)
- `products` - Product catalog
- `orders` - Order records
- `faqs` - FAQ entries
- `journals` - Blog posts
- `site_settings` - Site configuration
- `instagram_posts` - Instagram feed cache
- `tiktok_settings` - TikTok integration

### Storage Buckets
- Product images
- Journal images
- Brand assets

---

## 🧩 Key Components

### Layout Components

#### Navbar
- Logo & branding
- Navigation links
- Language selector
- Cart icon with count
- Mobile menu trigger
- Theme toggle

#### Footer
- Company info
- Quick links
- Social media links
- Newsletter signup
- Payment methods

#### AnnouncementBar
- Promotional messages
- Dismissible
- Persistent state

### Shop Components

#### ProductCard
- Product image
- Name, price, badge
- Quick view button
- Add to cart
- Wishlist toggle

#### CartDrawer
- Slide-out cart panel
- Item list with quantities
- Remove items
- Cart total
- WhatsApp checkout link

#### FilterSidebar
- Category filters
- Price range
- Color filters
- Size filters

### Admin Components

#### ProductManager
- CRUD operations for products
- Image upload
- Variant management
- Stock tracking

#### OrderManager
- Order list
- Order status updates
- Customer details

---

## 🪝 Hooks

### useProducts
```typescript
const { products, loading, error } = useProducts();
```
Fetches products from Supabase with fallback to static data.

### useFAQs
```typescript
const { faqs, loading } = useFAQs();
```
Fetches FAQ data from Supabase.

### useJournals
```typescript
const { journals, loading } = useJournals();
```
Fetches blog posts from Supabase.

### useFormatPrice
```typescript
const formatPrice = useFormatPrice();
const formatted = formatPrice(189000); // "Rp 189.000"
```
Formats prices based on current language/currency.

### useSiteSettings
```typescript
const { settings, loading } = useSiteSettings();
```
Fetches site configuration from Supabase.

### useInstagram
```typescript
const { posts, loading } = useInstagram();
```
Fetches Instagram feed data.

### useTikTokLive
```typescript
const { isLive, loading } = useTikTokLive();
```
Checks TikTok live status.

---

## 🔨 Build & Development

### Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Run tests
npm run test

# Lint code
npm run lint

# Generate sitemap
npm run sitemap

# Start Node.js server (if applicable)
npm run server
```

### Development Server
- **Port:** 5173 (default Vite)
- **Hot Module Replacement (HMR)** enabled
- **TypeScript** type checking in IDE

### Build Output
- **Directory:** `dist/`
- **Assets:** Hashed filenames for cache busting
- **Code splitting:** Automatic via lazy loading

---

## 🔐 Environment Variables

### Required Variables

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Instagram Integration
VITE_INSTAGRAM_ACCESS_TOKEN=your_instagram_access_token_here

# WhatsApp
VITE_WHATSAPP_PHONE=6281919234222
```

### Environment Files
- `.env.example` - Template with placeholder values
- `.env` - Local development (gitignored)
- `.env.production` - Production values (Vercel)

---

## 🗄️ Database Schema

### Products Table
```sql
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    name_en TEXT,
    name_id TEXT,
    name_fr TEXT,
    name_zh TEXT,
    price NUMERIC NOT NULL,
    original_price NUMERIC,
    image TEXT,
    category TEXT,
    size TEXT[],
    color TEXT,
    color_hex TEXT,
    badge TEXT,
    sold_count INTEGER DEFAULT 0,
    stock INTEGER,
    description TEXT,
    description_en TEXT,
    description_id TEXT,
    description_fr TEXT,
    description_zh TEXT,
    variants JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Orders Table
```sql
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT,
    items JSONB NOT NULL,
    total NUMERIC NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT NOW()
);
```

### FAQs Table
```sql
CREATE TABLE faqs (
    id SERIAL PRIMARY KEY,
    question TEXT NOT NULL,
    question_en TEXT,
    question_id TEXT,
    question_fr TEXT,
    question_zh TEXT,
    answer TEXT NOT NULL,
    answer_en TEXT,
    answer_id TEXT,
    answer_fr TEXT,
    answer_zh TEXT,
    category TEXT,
    order_index INTEGER DEFAULT 0
);
```

### Journals Table
```sql
CREATE TABLE journals (
    id SERIAL PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    title_en TEXT,
    title_id TEXT,
    title_fr TEXT,
    title_zh TEXT,
    excerpt TEXT,
    content TEXT NOT NULL,
    image TEXT,
    author TEXT,
    published_at TIMESTAMP DEFAULT NOW(),
    tags TEXT[]
);
```

---

## 🧪 Testing

### Test Framework
- **Vitest** - Fast unit test runner
- **@testing-library/react** - Component testing utilities
- **jsdom** - DOM simulation

### Test Files
```
src/
├── components/common/ErrorBoundary.test.tsx
├── context/CartContext.test.tsx
├── context/NotificationContext.test.tsx
├── context/ThemeContext.test.tsx
├── context/WishlistContext.test.tsx
├── data/products.test.ts
├── hooks/useProducts.test.ts
├── hooks/useSiteSettings.test.ts
├── i18n/locales.test.ts
├── lib/currency.test.ts
└── lib/images.test.ts
```

### Running Tests
```bash
npm run test          # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

---

## 🚀 Deployment

### Platform
- **Vercel** (primary)
- Configured via `vercel.json`

### Vercel Configuration
```json
{
    "rewrites": [
        { "source": "/(.*)", "destination": "/index.html" }
    ]
}
```

### Build Command
```bash
npm run build
```

### Output Directory
```
dist/
```

### Environment Variables (Vercel)
Set in Vercel dashboard:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_INSTAGRAM_ACCESS_TOKEN`
- `VITE_WHATSAPP_PHONE`

### Analytics
- **Vercel Analytics** integrated via `@vercel/analytics`

---

## 📝 Key Implementation Notes

### 1. **Lazy Loading Strategy**
All page components are lazy-loaded to reduce initial bundle size:
```typescript
const ShopPage = lazy(() => import('./pages/ShopPage'));
```

### 2. **Error Handling**
- ErrorBoundary wraps main content
- Graceful fallbacks for failed API calls
- Toast notifications for user feedback

### 3. **Storage Fallback**
localStorage with memory fallback for environments where storage is blocked:
```typescript
const safeStorage = {
    getItem: (key: string) => {
        try {
            return localStorage.getItem(key);
        } catch {
            return memoryStorage[key] || null;
        }
    },
    // ...
};
```

### 4. **Currency Conversion**
Dynamic exchange rates fetched on app startup:
```typescript
// main.tsx
fetchLatestRates();
```

### 5. **SEO Implementation**
- Dynamic meta tags per page
- JSON-LD structured data
- Semantic HTML
- Sitemap generation script

### 6. **Responsive Design**
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Mobile menu for small screens

### 7. **Theme System**
- CSS variables for colors
- TailwindCSS dark mode classes
- Persistent preference

---

## 🔍 Code Quality

### TypeScript Configuration
- **Strict mode** enabled
- **No unused locals/parameters**
- **No fallthrough cases**
- **Isolated modules**

### Linting
- ESLint with TypeScript support
- React hooks rules
- React refresh plugin

### Code Style
- Functional components
- Hooks-based state management
- TypeScript interfaces for type safety
- Consistent naming conventions

---

## 📚 Additional Resources

### SQL Migration Files
- `add_product_translations.sql` - Multi-language product support
- `add_tiktok_settings.sql` - TikTok integration
- `add_variants_column.sql` - Product variants
- `create_faqs_table.sql` - FAQ system
- `create_journals_table.sql` - Blog system
- `create_orders_table.sql` - Order management
- `setup_site_settings.sql` - Site configuration
- `supabase_bucket_setup.sql` - Storage buckets

### Python Scripts
- `extract_ig.py` - Instagram data extraction
- `generate_pdf.py` - PDF generation
- `list_profiles.py` - Profile management
- `rescue_assets.py` - Asset recovery

### PowerShell Scripts
- `compress_videos.ps1` - Video compression

---

## 🎯 Future Enhancements (Potential)

1. **Payment Gateway Integration**
   - Midtrans, Xendit, or Stripe
   - Multiple payment methods

2. **Advanced Search**
   - Full-text search
   - Filters by multiple attributes
   - Search suggestions

3. **Customer Reviews**
   - Product ratings
   - Review moderation
   - Photo reviews

4. **Loyalty Program**
   - Points system
   - Referral rewards
   - Member tiers

5. **Email Marketing**
   - Newsletter integration
   - Abandoned cart emails
   - Order confirmations

6. **Advanced Analytics**
   - Conversion tracking
   - User behavior analysis
   - A/B testing

7. **Mobile App**
   - React Native version
   - Push notifications
   - Offline support

---

## 📞 Support & Maintenance

### Contact
- **WhatsApp:** +6281919234222
- **Email:** (Add if available)
- **Location:** Komplek Adi Bumi Graha, Bandung 40292, Indonesia

### Maintenance Mode
Toggle in `App.tsx`:
```typescript
const isMaintenanceMode = false; // Set to true to enable
```

Bypass with: `?bypass=true`

---

**Last Updated:** 2026-05-05  
**Version:** 0.0.0  
**Maintainer:** DEENHA Development Team
