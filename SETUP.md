# Setup Guide - Elite Legal Partners Website

## 🚀 Quick Setup (5 minutes)

### Step 1: Install Dependencies
```bash
# Install root dependencies (for running both servers)
npm install

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### Step 2: Environment Configuration

Create `frontend/.env.local`:
```env
# Email Configuration (Required for contact form)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-gmail-app-password
SMTP_FROM=noreply@elitelegal.com
CONTACT_EMAIL=contact@elitelegal.com

# Strapi Configuration
STRAPI_API_URL=http://localhost:1337
STRAPI_API_TOKEN=your-token-here
```

### Step 3: Start Development Servers

Option A - Start both servers at once:
```bash
# From root directory
npm run dev
```

Option B - Start servers separately:
```bash
# Terminal 1 - Backend
cd backend
npm run develop

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

### Step 4: Initial Strapi Setup
1. Open http://localhost:1337/admin
2. Create admin account
3. Content types are pre-configured
4. Add sample content

### Step 5: View Your Website
- Frontend: http://localhost:3000
- Backend Admin: http://localhost:1337/admin

## 📧 Email Setup (Gmail)

### Method 1: App Password (Recommended)
1. Enable 2FA on your Gmail account
2. Go to Google Account → Security → 2-Step Verification
3. Click "App passwords"
4. Generate password for "Mail"
5. Use this password in SMTP_PASS

### Method 2: OAuth2 (Advanced)
For production environments, consider OAuth2 setup.

## 🎨 Customization

### Colors
Edit `frontend/src/app/globals.css`:
```css
:root {
  --primary: your-primary-color;
  --accent: your-accent-color;
}
```

### Content
1. **Logo**: Replace in navigation component
2. **Company Info**: Update in footer and contact components
3. **Practice Areas**: Modify in practice-areas-section
4. **Testimonials**: Update in testimonials-section

### Adding Content via Strapi
1. **Categories**: Create practice area categories
2. **Articles**: Add legal articles with rich content
3. **Media**: Upload images and documents
4. **SEO**: Configure meta tags and descriptions

## 🚀 Production Deployment

### Frontend (Vercel)
```bash
# Connect to Vercel
vercel

# Set environment variables in Vercel dashboard
```

### Backend (Railway)
```bash
# Install Railway CLI
npm install -g @railway/cli

# Deploy
railway login
railway init
railway up
```

### Environment Variables for Production
```env
# Frontend (.env.local)
STRAPI_API_URL=https://your-strapi-domain.com
SMTP_HOST=your-production-smtp
CONTACT_EMAIL=contact@yourdomain.com

# Backend
NODE_ENV=production
DATABASE_URL=your-postgres-url
JWT_SECRET=random-string-64-chars
ADMIN_JWT_SECRET=another-random-string
```

## 🛠️ Development Commands

```bash
# Root directory commands
npm run dev              # Start both servers
npm run build           # Build both applications
npm run start           # Start production servers
npm run install:all     # Install all dependencies
npm run clean           # Remove all node_modules

# Frontend commands (from frontend/)
npm run dev             # Development server
npm run build           # Production build
npm run start           # Production server
npm run lint            # ESLint checking

# Backend commands (from backend/)
npm run develop         # Development with admin
npm run start           # Production server
npm run build           # Build admin panel
npm run strapi          # Strapi CLI commands
```

## 🔧 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Kill processes on ports
npx kill-port 3000 1337
```

#### Email Not Sending
1. Check SMTP credentials
2. Verify App Password (not regular password)
3. Check spam folder
4. Enable "Less secure app access" if needed

#### Strapi Admin Not Loading
1. Clear browser cache
2. Check console for errors
3. Restart Strapi server
4. Check database connection

#### Build Errors
```bash
# Clear Next.js cache
cd frontend
rm -rf .next

# Clear npm cache
npm cache clean --force
```

### Database Issues
```bash
# Reset Strapi database (development)
cd backend
rm -rf .tmp/data.db
npm run develop
```

## 📱 Testing

### Frontend Testing
```bash
cd frontend
npm run lint           # Code linting
npm run build          # Build verification
```

### Manual Testing Checklist
- [ ] Landing page loads correctly
- [ ] Navigation works on all devices
- [ ] Contact form sends emails
- [ ] Articles page displays content
- [ ] Individual article pages load
- [ ] Search and filtering work
- [ ] Mobile responsiveness
- [ ] Page load performance

## 🎯 Next Steps

### Content Strategy
1. **Legal Articles**: Create 10-15 high-quality articles
2. **Practice Areas**: Detail each service offering
3. **Team Profiles**: Add attorney biographies
4. **Case Studies**: Highlight successful cases
5. **Resources**: Legal guides and downloads

### SEO Optimization
1. **Meta Tags**: Optimize all page titles and descriptions
2. **Structured Data**: Add JSON-LD for better search results
3. **Site Map**: Generate and submit to search engines
4. **Page Speed**: Optimize images and performance
5. **Local SEO**: Add business listings and reviews

### Analytics Setup
1. **Google Analytics**: Track website traffic
2. **Google Search Console**: Monitor search performance  
3. **Contact Form Analytics**: Track conversion rates
4. **User Behavior**: Heatmaps and session recordings

### Security Considerations
1. **HTTPS**: Ensure SSL certificates
2. **Rate Limiting**: Protect contact form from spam
3. **Input Validation**: Sanitize all form inputs
4. **Regular Updates**: Keep dependencies current

## 📞 Support

Need help? Contact us:
- Documentation: Check inline code comments
- Issues: Create GitHub issue
- Email: support@elitelegal.com

---

**Happy coding! 🚀**
