# Berg Finance Website

Professional website for Berg Finance - Daniel Berg's financial consulting services.

## Features

- Modern, responsive design
- Contact form with email integration
- Callback request modal
- Professional German content
- Optimized for performance and SEO

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/yourusername/berg-finance-website.git
cd berg-finance-website
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Static Export

\`\`\`bash
npm run build
\`\`\`

The static files will be generated in the `out` directory.

## Email Integration

To enable email functionality:

1. Sign up for an email service (Resend, SendGrid, etc.)
2. Add your API key to environment variables
3. Update the server actions in `app/actions/`

## Environment Variables

Create a `.env.local` file:

\`\`\`
EMAIL_API_KEY=your_email_service_api_key
EMAIL_FROM=daniel@berg-ams.de
\`\`\`

## Project Structure

\`\`\`
├── app/
│   ├── actions/          # Server actions for forms
│   ├── components/       # React components
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Homepage
├── public/
│   └── images/           # Static images
├── README.md
├── next.config.mjs
├── package.json
├── tailwind.config.js
└── tsconfig.json
\`\`\`

## License

Private - All rights reserved by Daniel Berg / Berg Finance

## Contact

Daniel Berg - daniel@berg-ams.de
