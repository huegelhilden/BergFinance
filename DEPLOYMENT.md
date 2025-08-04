# Deployment Guide

## Quick Deploy to Vercel

1. **Push to GitHub**:
   \`\`\`bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Deploy automatically

## Manual Deployment Steps

### 1. Prepare Repository
\`\`\`bash
# Initialize git repository
git init
git add .
git commit -m "Initial commit"

# Add remote repository
git remote add origin https://github.com/yourusername/berg-finance-website.git
git push -u origin main
\`\`\`

### 2. Environment Setup
Create `.env.local` for local development:
\`\`\`
EMAIL_API_KEY=your_api_key_here
EMAIL_FROM=daniel@berg-ams.de
\`\`\`

### 3. Email Service Integration
To enable contact forms:

**Option A: Resend (Recommended)**
\`\`\`bash
npm install resend
\`\`\`

**Option B: SendGrid**
\`\`\`bash
npm install @sendgrid/mail
\`\`\`

Update `app/actions/callback-request.ts` and `app/components/contact-form.tsx` with your chosen service.

### 4. Domain Setup
1. Purchase domain (e.g., berg-finance.de)
2. Add custom domain in Vercel dashboard
3. Update DNS records as instructed

## Production Checklist

- [ ] Email service configured
- [ ] Environment variables set
- [ ] Custom domain configured
- [ ] SSL certificate active
- [ ] Analytics added (optional)
- [ ] SEO meta tags verified
- [ ] Contact forms tested
- [ ] Mobile responsiveness checked

## Support

For deployment issues, contact: daniel@berg-ams.de
