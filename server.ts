import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Initial Default Data
let settings = {
  siteName: 'AYANSH MINDS',
  siteDescription: 'Empowering Minds, Enhancing Productivity through innovative consulting, digital strategy, and media content.',
  themeMode: 'light' as const,
  primaryColor: '#3b82f6', // Indigo Blue
  secondaryColor: '#0f172a', // Slate 900
  accentColor: '#10b981', // Emerald
  headingFont: 'Plus Jakarta Sans',
  bodyFont: 'Inter',
  blogLayout: 'grid' as const,
  logoUrl: 'https://picsum.photos/seed/ayansh-logo/200/60',
  faviconUrl: 'https://picsum.photos/seed/ayansh-logo/64/64',
  metaTitle: 'AYANSH MINDS | Empowering Minds, Enhancing Productivity',
  metaDescription: 'Discover expert strategy, productivity consulting, digital media, and insights from AYANSH MINDS.',
  socialLinks: {
    facebook: 'https://facebook.com/ayanshminds',
    twitter: 'https://x.com/ayanshminds',
    instagram: 'https://instagram.com/ayanshminds',
    linkedin: 'https://linkedin.com/company/ayanshminds',
    youtube: 'https://youtube.com/@ayanshminds',
  },
  contactInfo: {
    email: 'contact@ayanshminds.com',
    phone: '+1 (800) 555-0199',
    address: '750 Tech Innovation Way, Suite 400, Silicon Valley, CA 94025',
    hours: 'Mon - Fri: 8:00 AM - 6:00 PM PST',
  }
};

interface ServerBlogPost {
  id: string;
  title: string;
  slug: string;
  featuredImage: string;
  excerpt: string;
  content: string;
  tags: string[];
  category: string;
  status: 'published' | 'draft';
  publishDate: string;
  readTimeMinutes: number;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  viewsCount: number;
}

let posts: ServerBlogPost[] = [
  {
    id: 'post-1',
    title: '5 AI Frameworks for Scaling Modern Enterprise Workflows in 2026',
    slug: '5-ai-frameworks-scaling-enterprise-workflows-2026',
    featuredImage: 'https://picsum.photos/seed/ai-workflow/1200/630',
    excerpt: 'Explore how top-tier organizations leverage multi-agent orchestration and contextual knowledge graphs to drive 10x team efficiency.',
    content: `
<h2>The Shift to Agentic Workflows</h2>
<p>Modern enterprises are moving beyond isolated AI chatbots toward multi-agent operational frameworks. When intelligent systems collaborate across specialized tasks, cycle times drop dramatically while output quality rises.</p>

<h3>1. Contextual Knowledge Synthesis</h3>
<p>Connecting generative models to your unified knowledge repositories allows real-time context retrieval without manual search overhead. Context awareness ensures that insights remain aligned with organizational goals.</p>

<blockquote>"True productivity in the AI era isn't about working faster—it's about eliminating friction between intention and execution."</blockquote>

<h3>2. Human-in-the-Loop Governance</h3>
<p>Automated processes perform best when paired with intuitive feedback loops. Establishing clear oversight checkpoints ensures high compliance without slowing down rapid iteration.</p>

<h3>3. Cross-Departmental Automation</h3>
<p>Integrating design, development, and marketing channels through automated pipelines creates a cohesive digital output stream.</p>
    `,
    tags: ['Artificial Intelligence', 'Productivity', 'Enterprise'],
    category: 'Digital Strategy',
    status: 'published' as const,
    publishDate: '2026-07-20',
    readTimeMinutes: 5,
    author: {
      name: 'Ayansh Sharma',
      avatar: 'https://picsum.photos/seed/ayansh-avatar/150/150',
      role: 'Founder & Chief Strategist'
    },
    viewsCount: 342
  },
  {
    id: 'post-2',
    title: 'Designing High-Contrast Minimalist Interfaces That Convert',
    slug: 'designing-high-contrast-minimalist-interfaces-convert',
    featuredImage: 'https://picsum.photos/seed/design-ui/1200/630',
    excerpt: 'How calculated whitespace, purposeful typography, and optical alignment build memorable digital brand experiences.',
    content: `
<h2>The Science of Visual Clarity</h2>
<p>Minimalism isn't about removing necessary elements; it's about removing distractions so vital details shine effortlessly. High contrast typography paired with intentional grid spacing guides user attention intuitively.</p>

<h3>Spatial Harmony & Padding Math</h3>
<p>A harmonious user interface relies on proportional scale. When padding scales logically with font sizes, visual hierarchy feels natural and comfortable across all screen sizes.</p>

<h3>Micro-Interactions That Matter</h3>
<p>Subtle hover states and gentle state transitions reinforce user feedback without causing cognitive overload.</p>
    `,
    tags: ['UI/UX Design', 'Branding', 'Minimalism'],
    category: 'Design Systems',
    status: 'published' as const,
    publishDate: '2026-07-18',
    readTimeMinutes: 4,
    author: {
      name: 'Maya Lin',
      avatar: 'https://picsum.photos/seed/maya-avatar/150/150',
      role: 'Lead Product Designer'
    },
    viewsCount: 289
  },
  {
    id: 'post-3',
    title: 'Building Resilient Content Ecosystems for Global Scale',
    slug: 'building-resilient-content-ecosystems-global-scale',
    featuredImage: 'https://picsum.photos/seed/content-strategy/1200/630',
    excerpt: 'Strategies for managing multi-channel digital publishing while maintaining complete brand alignment and administrative control.',
    content: `
<h2>Unified Headless Content Distribution</h2>
<p>Creating modular content models allows single-source editing that propagates instantly across web, mobile, and social platforms.</p>

<h3>Key Pillars of Content Operations</h3>
<ul>
  <li>Centralized asset repositories with instant tagging</li>
  <li>Customizable theme parameters and global style locks</li>
  <li>Structured metadata for optimized SEO performance</li>
</ul>
    `,
    tags: ['Content Strategy', 'SEO', 'CMS'],
    category: 'Content Operations',
    status: 'published' as const,
    publishDate: '2026-07-12',
    readTimeMinutes: 6,
    author: {
      name: 'David Vance',
      avatar: 'https://picsum.photos/seed/david-avatar/150/150',
      role: 'Head of Content Engineering'
    },
    viewsCount: 198
  }
];

let pages = [
  {
    slug: 'home',
    title: 'Empowering Minds, Enhancing Productivity',
    subtitle: 'Strategic consulting, digital media, and bespoke technology solutions built for forward-thinking leaders.',
    heroImage: 'https://picsum.photos/seed/hero-banner/1920/1080',
    content: 'Welcome to AYANSH MINDS. We partner with ambitious organizations to streamline operations, craft high-impact digital experiences, and build scalable growth engines.',
    lastUpdated: '2026-07-25'
  },
  {
    slug: 'about',
    title: 'Who We Are',
    subtitle: 'A passionate collective of strategists, creators, and technologists dedicated to excellence.',
    heroImage: 'https://picsum.photos/seed/about-team/1920/1080',
    content: 'At AYANSH MINDS, we believe clarity drives performance. Founded with the mission to elevate business workflows and content strategy, our multidisciplinary team brings world-class experience to every engagement.',
    lastUpdated: '2026-07-24'
  },
  {
    slug: 'services',
    title: 'Our Core Capabilities',
    subtitle: 'Tailored consulting and production services designed to transform your operations.',
    heroImage: 'https://picsum.photos/seed/services-bg/1920/1080',
    content: 'From digital transformation to multimedia storytelling, explore our range of customized solutions.',
    lastUpdated: '2026-07-23'
  },
  {
    slug: 'destinations',
    title: 'Global Presence & Service Hubs',
    subtitle: 'Delivering innovation and consulting excellence across major global tech centers.',
    heroImage: 'https://picsum.photos/seed/global-map/1920/1080',
    content: 'Our team operates across key financial and technology hubs worldwide, offering seamless strategic coverage.',
    lastUpdated: '2026-07-22'
  },
  {
    slug: 'contact',
    title: 'Get In Touch',
    subtitle: 'Ready to elevate your organization? Let’s start a conversation today.',
    heroImage: 'https://picsum.photos/seed/contact-hero/1920/1080',
    content: 'Reach out to our strategic team for inquiries, consultations, or media requests.',
    lastUpdated: '2026-07-25'
  }
];

let mediaLibrary = [
  {
    id: 'media-1',
    fileName: 'hero-banner.jpg',
    url: 'https://picsum.photos/seed/hero-banner/1920/1080',
    sizeBytes: 420000,
    uploadedAt: '2026-07-20',
    type: 'image/jpeg'
  },
  {
    id: 'media-2',
    fileName: 'ai-workflow.jpg',
    url: 'https://picsum.photos/seed/ai-workflow/1200/630',
    sizeBytes: 280000,
    uploadedAt: '2026-07-18',
    type: 'image/jpeg'
  },
  {
    id: 'media-3',
    fileName: 'ayansh-logo.png',
    url: 'https://picsum.photos/seed/ayansh-logo/200/60',
    sizeBytes: 150000,
    uploadedAt: '2026-07-15',
    type: 'image/png'
  }
];

let contactInquiries = [
  {
    id: 'inq-1',
    name: 'Sarah Jenkins',
    email: 'sarah.j@acmeinc.com',
    subject: 'Enterprise Productivity Consulting Inquiry',
    message: 'Hello AYANSH MINDS team! We are looking to overhaul our digital content workflows and would love to schedule a consultation.',
    submittedAt: '2026-07-25 09:14',
    isRead: false
  },
  {
    id: 'inq-2',
    name: 'Marcus Vance',
    email: 'marcus@innovatelabs.io',
    subject: 'Partnership & Multimedia Strategy',
    message: 'Interested in partnering on an upcoming tech podcast and media series.',
    submittedAt: '2026-07-24 14:30',
    isRead: true
  }
];

interface ActivityLog {
  id: string;
  action: string;
  details: string;
  timestamp: string;
  user: string;
  type: string;
}

let activityLogs: ActivityLog[] = [
  {
    id: 'act-1',
    action: 'Post Published',
    details: 'Published "5 AI Frameworks for Scaling Modern Enterprise Workflows"',
    timestamp: '2026-07-20 10:15',
    user: 'admin@ayanshminds.com',
    type: 'post' as const
  },
  {
    id: 'act-2',
    action: 'Theme Color Updated',
    details: 'Changed primary brand accent color to Indigo Blue (#3b82f6)',
    timestamp: '2026-07-22 16:40',
    user: 'admin@ayanshminds.com',
    type: 'setting' as const
  }
];

// Helper to log activities
function logActivity(action: string, details: string, type: 'post' | 'page' | 'setting' | 'media' | 'inquiry' | 'auth') {
  activityLogs.unshift({
    id: `act-${Date.now()}`,
    action,
    details,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
    user: 'admin@ayanshminds.com',
    type
  });
}

// REST API Endpoints

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Settings API
app.get('/api/settings', (req, res) => {
  res.json(settings);
});

app.put('/api/settings', (req, res) => {
  settings = { ...settings, ...req.body };
  logActivity('Settings Updated', 'Updated global theme, typography or site configuration', 'setting');
  res.json({ success: true, settings });
});

// Pages API
app.get('/api/pages', (req, res) => {
  res.json(pages);
});

app.get('/api/pages/:slug', (req, res) => {
  const page = pages.find(p => p.slug === req.params.slug);
  if (!page) return res.status(404).json({ error: 'Page not found' });
  res.json(page);
});

app.put('/api/pages/:slug', (req, res) => {
  const index = pages.findIndex(p => p.slug === req.params.slug);
  if (index === -1) {
    pages.push({
      slug: req.params.slug,
      title: req.body.title || 'Untitled',
      subtitle: req.body.subtitle || '',
      heroImage: req.body.heroImage || 'https://picsum.photos/seed/default/1920/1080',
      content: req.body.content || '',
      lastUpdated: new Date().toISOString().split('T')[0]
    });
  } else {
    pages[index] = {
      ...pages[index],
      ...req.body,
      lastUpdated: new Date().toISOString().split('T')[0]
    };
  }
  logActivity('Page Modified', `Updated content for page /${req.params.slug}`, 'page');
  res.json({ success: true, page: pages.find(p => p.slug === req.params.slug) });
});

// Posts API
app.get('/api/posts', (req, res) => {
  let result = [...posts];
  const { status, category, tag, search } = req.query;

  if (status) {
    result = result.filter(p => p.status === status);
  }
  if (category) {
    result = result.filter(p => p.category.toLowerCase() === String(category).toLowerCase());
  }
  if (tag) {
    result = result.filter(p => p.tags.some(t => t.toLowerCase() === String(tag).toLowerCase()));
  }
  if (search) {
    const q = String(search).toLowerCase();
    result = result.filter(p => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.content.toLowerCase().includes(q));
  }

  res.json(result);
});

app.get('/api/posts/:slug', (req, res) => {
  const post = posts.find(p => p.slug === req.params.slug || p.id === req.params.slug);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  
  // Increment view counter
  post.viewsCount = (post.viewsCount || 0) + 1;
  res.json(post);
});

app.post('/api/posts', (req, res) => {
  const { title, excerpt, content, featuredImage, tags, category, status } = req.body;
  const slug = req.body.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  
  const newPost = {
    id: `post-${Date.now()}`,
    title: title || 'Untitled Post',
    slug,
    featuredImage: featuredImage || 'https://picsum.photos/seed/post/1200/630',
    content: content || '<p>Article content goes here...</p>',
    excerpt: excerpt || 'Article overview...',
    tags: Array.isArray(tags) ? tags : ['General'],
    category: category || 'Insights',
    status: (status === 'draft' ? 'draft' : 'published') as 'published' | 'draft',
    publishDate: req.body.publishDate || new Date().toISOString().split('T')[0],
    readTimeMinutes: Math.max(1, Math.ceil((content || '').split(' ').length / 200)),
    author: {
      name: 'Ayansh Sharma',
      avatar: 'https://picsum.photos/seed/ayansh-avatar/150/150',
      role: 'Chief Editor'
    },
    viewsCount: 1
  };

  posts.unshift(newPost);
  logActivity('New Post Created', `Created post "${newPost.title}"`, 'post');
  res.status(201).json(newPost);
});

app.put('/api/posts/:id', (req, res) => {
  const index = posts.findIndex(p => p.id === req.params.id || p.slug === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Post not found' });

  posts[index] = {
    ...posts[index],
    ...req.body,
    readTimeMinutes: Math.max(1, Math.ceil(((req.body.content || posts[index].content) || '').split(' ').length / 200))
  };

  logActivity('Post Updated', `Updated post "${posts[index].title}"`, 'post');
  res.json(posts[index]);
});

app.delete('/api/posts/:id', (req, res) => {
  const index = posts.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Post not found' });

  const deleted = posts.splice(index, 1)[0];
  logActivity('Post Deleted', `Deleted post "${deleted.title}"`, 'post');
  res.json({ success: true, deleted });
});

// Media Library API
app.get('/api/media', (req, res) => {
  res.json(mediaLibrary);
});

app.post('/api/media/upload', (req, res) => {
  const { fileName, url, type, sizeBytes } = req.body;
  const newItem = {
    id: `media-${Date.now()}`,
    fileName: fileName || `image-${Date.now()}.jpg`,
    url: url || `https://picsum.photos/seed/upload-${Date.now()}/1200/800`,
    sizeBytes: sizeBytes || Math.floor(Math.random() * 300000) + 100000,
    uploadedAt: new Date().toISOString().split('T')[0],
    type: type || 'image/jpeg'
  };

  mediaLibrary.unshift(newItem);
  logActivity('Media Uploaded', `Uploaded asset ${newItem.fileName}`, 'media');
  res.status(201).json(newItem);
});

app.delete('/api/media/:id', (req, res) => {
  const index = mediaLibrary.findIndex(m => m.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Media not found' });

  const deleted = mediaLibrary.splice(index, 1)[0];
  logActivity('Media Deleted', `Removed media asset ${deleted.fileName}`, 'media');
  res.json({ success: true, deleted });
});

// Contact Inquiries API
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required fields.' });
  }

  const inquiry = {
    id: `inq-${Date.now()}`,
    name,
    email,
    subject: subject || 'General Inquiry',
    message,
    submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    isRead: false
  };

  contactInquiries.unshift(inquiry);
  logActivity('Contact Submission', `New message received from ${name} (${email})`, 'inquiry');
  res.status(201).json({ success: true, inquiry, message: 'Thank you! Your message has been sent successfully.' });
});

app.get('/api/inquiries', (req, res) => {
  res.json(contactInquiries);
});

app.put('/api/inquiries/:id/read', (req, res) => {
  const inq = contactInquiries.find(i => i.id === req.params.id);
  if (inq) {
    inq.isRead = true;
  }
  res.json({ success: true, inq });
});

// Activity Logs API
app.get('/api/activity', (req, res) => {
  res.json(activityLogs);
});

// Auth API
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'admin@ayanshminds.com' && password === 'password123') {
    const user = {
      id: 'usr-admin',
      email: 'admin@ayanshminds.com',
      name: 'Ayansh Administrator',
      role: 'admin' as const,
      token: `mock-jwt-token-${Date.now()}`
    };
    logActivity('Admin Login', 'Admin user logged in successfully', 'auth');
    return res.json({ success: true, user });
  }

  res.status(401).json({ error: 'Invalid credentials. Use admin@ayanshminds.com / password123' });
});

app.get('/api/auth/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer mock-jwt-token')) {
    return res.json({
      id: 'usr-admin',
      email: 'admin@ayanshminds.com',
      name: 'Ayansh Administrator',
      role: 'admin',
      token: authHeader.split(' ')[1]
    });
  }
  res.status(401).json({ error: 'Unauthorized' });
});

// Dynamic Sitemap.xml Generator
app.get('/sitemap.xml', (req, res) => {
  const baseUrl = process.env.APP_URL || 'https://ayanshminds.com';
  
  const staticUrls = pages.map(p => `
  <url>
    <loc>${baseUrl}/${p.slug === 'home' ? '' : p.slug}</loc>
    <lastmod>${p.lastUpdated}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${p.slug === 'home' ? '1.0' : '0.8'}</priority>
  </url>`).join('');

  const blogUrls = posts.filter(p => p.status === 'published').map(p => `
  <url>
    <loc>${baseUrl}/blog/${p.slug}</loc>
    <lastmod>${p.publishDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`).join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticUrls}
  ${blogUrls}
</urlset>`;

  res.header('Content-Type', 'application/xml');
  res.send(xml);
});

// Dynamic Robots.txt Generator
app.get('/robots.txt', (req, res) => {
  const baseUrl = process.env.APP_URL || 'https://ayanshminds.com';
  const robots = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml
`;
  res.header('Content-Type', 'text/plain');
  res.send(robots);
});


// Vite Middleware for Dev & Static Production Serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
