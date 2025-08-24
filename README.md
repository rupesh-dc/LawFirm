# Ayushi Mishra And Associates - Modern Law Firm Website

A modern, responsive law firm website for Ayushi Mishra And Associates built with Next.js, shadcn/ui, Tailwind CSS, and Strapi CMS. This project features a beautiful landing page, article system, contact form with email functionality, and a powerful content management system.

## 🚀 Features

### Frontend Features
- **Modern Landing Page** with hero section, about, practice areas, testimonials, and stats
- **Article System** with categories, search, and dynamic routing
- **Contact Form** with email integration using Nodemailer
- **Responsive Design** optimized for all devices
- **Smooth Animations** using Framer Motion
- **Custom Theme** with modern, professional colors
- **SEO Optimized** with dynamic meta tags

### Backend Features
- **Strapi CMS** for content management
- **Article Management** with rich text editor
- **Category System** for organizing content
- **Media Management** for images and files
- **API Integration** with the frontend
- **Admin Interface** for content editors

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** components
- **Framer Motion** for animations
- **React Hook Form** with Zod validation
- **Nodemailer** for email functionality

### Backend
- **Strapi 5** CMS
- **SQLite** database (development)
- **REST API**
- **Media Library**
- **Admin Panel**

## 📁 Project Structure

```
root/
├── frontend/                 # Next.js frontend application
│   ├── src/
│   │   ├── app/             # App router pages
│   │   │   ├── api/         # API routes
│   │   │   ├── articles/    # Articles pages
│   │   │   ├── contact/     # Contact page
│   │   │   └── globals.css  # Global styles
│   │   ├── components/      # React components
│   │   │   ├── sections/    # Landing page sections
│   │   │   └── ui/          # shadcn/ui components
│   │   └── lib/             # Utility functions
│   ├── public/              # Static assets
│   └── package.json
├── backend/                 # Strapi CMS
│   ├── src/
│   │   ├── api/            # API endpoints
│   │   └── components/     # Strapi components
│   ├── config/             # Configuration files
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd law-firm-website
```

### 2. Setup Frontend
```bash
cd frontend
npm install
```

Create a `.env.local` file in the frontend directory:
```env
# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@elitelegal.com
CONTACT_EMAIL=contact@elitelegal.com

# Strapi Configuration
STRAPI_API_URL=http://localhost:1337
STRAPI_API_TOKEN=your-strapi-api-token
```

### 3. Setup Backend (Strapi)
```bash
cd ../backend
npm install
```

### 4. Start Development Servers

#### Start Strapi (Backend)
```bash
cd backend
npm run develop
```
This will start Strapi at `http://localhost:1337`

#### Start Next.js (Frontend)
```bash
cd frontend
npm run dev
```
This will start the frontend at `http://localhost:3000`

### 5. Initial Strapi Setup

1. Open `http://localhost:1337/admin`
2. Create your admin account
3. The content types (Article, Category) are already configured
4. Start adding content through the admin panel

## 📧 Email Configuration

### Gmail Setup
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a password for "Mail"
3. Use your Gmail address as `SMTP_USER` and the app password as `SMTP_PASS`

### Other Email Providers
Update the SMTP configuration in `.env.local` according to your provider:
- **Outlook**: `smtp-mail.outlook.com:587`
- **Yahoo**: `smtp.mail.yahoo.com:587`
- **Custom SMTP**: Use your provider's settings

## 🎨 Customization

### Colors and Theme
The custom theme is defined in `frontend/src/app/globals.css`. Key color variables:
- `--primary`: Main brand color (blue)
- `--accent`: Accent color (purple)
- `--secondary`: Secondary color (light blue)

### Content Management
1. **Categories**: Create article categories in Strapi admin
2. **Articles**: Add articles with rich content, images, and metadata
3. **Authors**: Configure author information for articles
4. **SEO**: Set meta titles, descriptions, and keywords

### Adding New Sections
1. Create component in `frontend/src/components/sections/`
2. Import and add to `frontend/src/app/page.tsx`
3. Follow existing patterns for animations and responsive design

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Backend (Railway/Heroku)
1. Create a new project on Railway or Heroku
2. Connect your repository
3. Set environment variables:
   ```
   NODE_ENV=production
   DATABASE_URL=your-database-url
   JWT_SECRET=your-jwt-secret
   ADMIN_JWT_SECRET=your-admin-jwt-secret
   APP_KEYS=key1,key2,key3,key4
   ```

### Database
For production, consider upgrading from SQLite to PostgreSQL:
1. Update `backend/config/database.ts`
2. Install `pg` package
3. Set database connection string in environment variables

## 📱 Features Overview

### Landing Page Sections
- **Hero Section**: Value proposition with clear CTAs
- **About Section**: Company values and achievements
- **Practice Areas**: Service offerings with icons
- **Stats Section**: Animated counters with achievements
- **Testimonials**: Client feedback carousel
- **CTA Section**: Final call-to-action

### Article System
- **Category Filtering**: Filter articles by practice area
- **Search Functionality**: Full-text search across titles and content
- **Featured Articles**: Highlight important content
- **SEO Optimization**: Dynamic meta tags and structured data
- **Social Sharing**: Share articles on social platforms

### Contact Form
- **Form Validation**: Client and server-side validation
- **Email Integration**: Automatic email notifications
- **Success States**: User feedback on form submission
- **Professional Templates**: Branded email templates

## 🔧 Development

### Code Structure
- **Components**: Reusable UI components
- **Sections**: Landing page sections
- **Pages**: Next.js pages and routing
- **API**: Backend API endpoints
- **Utilities**: Helper functions and configurations

### Best Practices
- TypeScript for type safety
- ESLint for code quality
- Responsive design patterns
- Accessible components
- Performance optimization

## 📞 Support

For questions or support:
- Create an issue in the repository
- Email: support@elitelegal.com
- Documentation: Check inline code comments

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Built with ❤️ for modern law firms**
