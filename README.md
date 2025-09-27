# 🚀 Nuxt Sanity Simple Blog

A modern, performant blog application built with **Nuxt.js 4** and **Sanity CMS**, featuring a clean Medium-inspired design and excellent SEO optimization.

## ✨ Features

- 📝 **Content Management**: Powered by Sanity CMS with structured content
- 🎨 **Modern Design**: Medium.com-inspired UI with Tailwind CSS
- 📱 **Responsive**: Mobile-first design that works on all devices
- 🔍 **SEO Optimized**: Dynamic meta tags, Open Graph, Twitter Cards, and JSON-LD structured data
- ⚡ **High Performance**: Built on Nuxt.js 4 with SSR and optimization
- 📖 **Rich Typography**: Tailwind Typography for beautiful article rendering
- 🏷️ **Categories & Tags**: Organized content with filtering capabilities
- 👤 **Author Profiles**: Rich author information and bios
- 📊 **Reading Time**: Estimated reading time for articles
- 🖼️ **Image Optimization**: Responsive images with proper lazy loading

## 🛠️ Tech Stack

- **Frontend**: Nuxt.js 4, Vue.js 3, TypeScript
- **Styling**: Tailwind CSS 4, Tailwind Typography, Nuxt UI
- **CMS**: Sanity.io
- **Content**: Portable Text for rich content
- **Deployment**: Ready for Vercel, Netlify, or any Node.js hosting

## 🎯 Project Structure

```
app/
├── assets/              # Static assets and global styles
│   └── main.css        # Global CSS imports
├── layouts/            # Nuxt layouts
│   └── BaseLayout.vue  # Main layout component
├── pages/              # File-based routing
│   ├── index.vue      # Homepage with article grid
│   └── [slug].vue     # Dynamic article pages
├── plugins/            # Nuxt plugins
│   └── sanity.ts      # Sanity client configuration
├── services/           # Business logic services
│   └── article.service.ts  # Article data fetching
└── types/              # TypeScript definitions
    └── index.d.ts     # Article and component types
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- A Sanity.io project with blog content structure

### 1. Clone & Install

```bash
# Clone the repository
git clone https://github.com/or-abdillh/nuxt-sanity-simple-blog.git
cd nuxt-sanity-simple-blog

# Install dependencies
npm install
```

### 2. Environment Setup

```bash
# Copy environment file
cp .env.example .env

# Edit .env with your Sanity credentials
```

Add your Sanity project details to `.env`:

```env
# Your Sanity project ID (find in Sanity.io project settings)
SANITY_PROJECT_ID=your_project_id

# The dataset to use (e.g., 'production', 'development')
SANITY_DATASET=production
```

### 3. Sanity Content Structure

Your Sanity project should have the following document types:

#### Article Schema
```javascript
{
  _type: "article",
  title: "string",
  slug: { current: "string" },
  publishedAt: "datetime",
  excerpt: "text",
  body: "array", // Portable Text
  author: "reference", // Reference to author document
  categories: "array", // Array of category references
  mainImage: {
   asset: {
     url: asset.asset->url
   },
  alt: "string"
},
  estimatedReadingTime: "number",
}
```

#### Author Schema
```javascript
{
  _type: "author",
  name: "string",
  image: "image",
}
```

#### Category Schema
```javascript
{
  _type: "category",
  title: "string",
  slug: { current: "string" },
}
```

### 4. Development

```bash
# Start development server
npm run dev

# Visit http://localhost:3000
```

### 5. Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Or generate static site
npm run generate
```

## 🎨 Customization

### Styling

The application uses Tailwind CSS 4 with custom components. Key style files:

- `app/assets/main.css` - Global styles and Tailwind imports
- Component-level scoped styles for specific customizations

### Content Types

Extend the Article type in `app/types/index.d.ts`:

```typescript
export type Article = {
  // Add your custom fields here
  featuredPost?: boolean
  tags?: string[]
  readingLevel?: 'beginner' | 'intermediate' | 'advanced'
}
```

### Sanity Configuration

Modify Sanity client settings in `app/plugins/sanity.ts`:

```typescript
const config = {
  projectId: publicConfig.sanityProjectId,
  dataset: publicConfig.sanityDataset,
  apiVersion: publicConfig.sanityApiVersion,
  useCdn: true, // Set to true in production for better performance
  perspective: 'published', // or 'previewDrafts' for draft content
}
```

### SEO Configuration

Update SEO defaults in `app/pages/[slug].vue`:

```typescript
// Replace these with your actual values
const baseUrl = 'https://yourdomain.com'
'Your Blog Name' // Site name
'@yourtwitterhandle' // Twitter handle
'/logo.png' // Logo URL
```

## 📦 Key Components

### ArticleService

The `ArticleService` class handles all Sanity CMS interactions:

```typescript
const articleService = new ArticleService()

// Get all articles
const articles = await articleService.getAllArticles()

// Get single article by slug
const article = await articleService.getArticleBySlug('article-slug')
```

### Layout System

- `BaseLayout.vue`: Main application layout
- Responsive navigation and footer
- Consistent spacing and typography

### SEO Features

- Dynamic meta tags based on article content
- Open Graph and Twitter Card support
- JSON-LD structured data for rich snippets
- Canonical URLs and proper meta descriptions

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
```

### Netlify

```bash
# Build command
npm run build

# Publish directory
.output/public

# Environment variables: Add SANITY_PROJECT_ID and SANITY_DATASET
```

### Environment Variables for Production

```env
SANITY_PROJECT_ID=your_project_id
SANITY_DATASET=production
```

## 🔧 Configuration Options

### Nuxt Configuration

Key configurations in `nuxt.config.ts`:

- **Modules**: Nuxt UI for components
- **CSS**: Tailwind CSS with typography plugin
- **Vite**: Optimized build with Sanity client SSR support
- **Runtime Config**: Environment-based Sanity configuration

### Performance Optimizations

- Image preloading for better Core Web Vitals
- Optimized Sanity queries with specific field selection
- CSS and JavaScript minification
- SSR for better SEO and initial load times

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support

If you have any questions or need help:

- Create an [Issue](https://github.com/or-abdillh/nuxt-sanity-simple-blog/issues)
- Check the [Nuxt.js Documentation](https://nuxt.com)
- Visit [Sanity.io Documentation](https://www.sanity.io/docs)

---

Built with ❤️ using Nuxt.js and Sanity CMS