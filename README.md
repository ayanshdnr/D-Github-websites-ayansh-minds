# AYANSH MINDS — Modern Professional SaaS CMS & Enterprise Portal

AYANSH MINDS is a full-stack, dynamic, modern professional web application featuring public services, multimedia content showcases, insights journal, destination showcases, and an administrative CMS control desk for complete site customization and content management.

---

## 🚀 Key Features

### Public Website
- **Responsive Architecture**: Built with a mobile-first approach using CSS Grid & Flexbox, optimized for Desktop, Tablet, and Mobile devices.
- **Sticky Header & Mobile Drawer**: Collapsible navigation with active page highlighting and quick theme toggle.
- **Dynamic Content & SEO**: Pages (`/`, `/about`, `/services`, `/destinations`, `/blog`, `/contact`) with auto-generated Meta/OpenGraph tags, XML Sitemap (`/sitemap.xml`), and Robots (`/robots.txt`).
- **Interactive Blog Journal**: Filter by search, category, tag cloud, or switch between 3-Column Grid and Detailed List views. Includes full post view with comments and reading time estimates.
- **Contact Desk**: Functional inquiry form sending data directly to the backend database with instant confirmation notifications.

### Admin SaaS CMS (`/admin`)
- **Secure Authentication**: Protected dashboard access with default credentials (`admin@ayanshminds.com` / `password123`).
- **Dashboard Overview**: Metrics for posts, static pages, media assets, unread messages, and real-time activity audit logs.
- **Theme & Customization Panel**:
  - Light/Dark mode switcher.
  - Live primary, secondary, and accent color pickers with preset color palettes.
  - Google Fonts selector for Headings (H1-H4) and Body text.
  - Default Blog layout selector (Grid vs List).
  - Brand Logo & Favicon picker.
- **Content Management**:
  - **Static Pages**: Edit Home, About, Services, Destinations, and Contact pages via WYSIWYG editor.
  - **Blog CRUD**: Create, edit, draft, publish, and delete blog articles with auto-generated slugs.
- **Central Media Gallery**: Store, view, search, import via URL, copy direct links, and reuse images across pages and posts.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React Icons.
- **Backend**: Node.js, Express, `tsx` (TypeScript Execution Engine), `esbuild`.
- **State & Theme**: React Context API, CSS Variables, Google Web Fonts API.

---

## 💻 Local Setup & Installation Instructions

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### 1. Clone the Repository & Install Dependencies
```bash
git clone https://github.com/ayanshminds/ayanshminds-app.git
cd ayanshminds-app
npm install
```

### 2. Environment Variables Configuration
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Ensure `GEMINI_API_KEY` is provided if using server-side Gemini capabilities.

### 3. Run Development Server
To launch the full-stack Express + Vite server with Hot Module Reloading:
```bash
npm run dev
```
The application will start on **`http://localhost:3000`**.

### 4. Build for Production
To bundle both the frontend Vite SPA assets and the backend CommonJS Express server (`dist/server.cjs`):
```bash
npm run build
```

### 5. Start Production Server
```bash
npm run start
```

---

## 🔑 Default Admin Access

To access the SaaS CMS Dashboard, navigate to **`http://localhost:3000/admin`** and log in with:

- **Email**: `admin@ayanshminds.com`
- **Password**: `password123`

---

## 🌐 Dynamic SEO Endpoints

- **XML Sitemap**: `http://localhost:3000/sitemap.xml`
- **Robots.txt**: `http://localhost:3000/robots.txt`
