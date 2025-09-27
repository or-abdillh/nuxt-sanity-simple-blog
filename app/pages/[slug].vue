<script setup lang="ts">

import { PortableText } from '@portabletext/vue';
import { ArticleService } from '~/services/article.service';
import type { Article } from '~/types';

// instances
const route = useRoute()

// services
const articleService = new ArticleService()

// computeds
const slug = computed(() => route.params.slug as string)

// Use asyncData for proper SSR and error handling
const { data: article, pending, error } = await useLazyAsyncData(
  `article-${slug.value}`,
  async () => {
    const articleData = await articleService.getArticleBySlug(slug.value)
    
    // If no article found, throw error that Nuxt can handle properly
    if (!articleData) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Article Not Found'
      })
    }
    
    return articleData
  },
  {
    // Key will change when slug changes, triggering refetch
    watch: [slug]
  }
)

// Watch for article data changes to set meta tags
watch(article, (newArticle) => {
  if (newArticle) {
    setArticleMeta(newArticle)
  }
}, { immediate: true })


// Set dynamic meta tags for the article
const setArticleMeta = (articleData: Article) => {
  const baseUrl = 'https://yourdomain.com' // Replace with your actual domain
  const currentUrl = `${baseUrl}/${articleData.slug.current}`
  
  useHead({
    // Page title
    title: articleData.title,
    
    // Meta description
    meta: [
      // Basic meta tags
      {
        name: 'description',
        content: articleData.excerpt || `Read ${articleData.title} by ${articleData.author?.name || 'Anonymous'}`
      },
      {
        name: 'keywords',
        content: articleData.categories?.map(cat => cat.title).join(', ') || ''
      },
      {
        name: 'author',
        content: articleData.author?.name || 'Anonymous'
      },
      {
        name: 'published_time',
        content: articleData.publishedAt
      },
      {
        name: 'reading_time',
        content: `${articleData.estimatedReadingTime || 5} minutes`
      },
      
      // Open Graph meta tags
      {
        property: 'og:type',
        content: 'article'
      },
      {
        property: 'og:title',
        content: articleData.title
      },
      {
        property: 'og:description',
        content: articleData.excerpt || `Read ${articleData.title} by ${articleData.author?.name || 'Anonymous'}`
      },
      {
        property: 'og:url',
        content: currentUrl
      },
      {
        property: 'og:site_name',
        content: 'Your Blog Name' // Replace with your blog name
      },
      {
        property: 'og:image',
        content: articleData.mainImage?.asset?.url || '/default-og-image.jpg'
      },
      {
        property: 'og:image:width',
        content: '1200'
      },
      {
        property: 'og:image:height',
        content: '630'
      },
      {
        property: 'og:image:alt',
        content: articleData.mainImage?.alt || articleData.title
      },
      
      // Article specific Open Graph tags
      {
        property: 'article:published_time',
        content: articleData.publishedAt
      },
      {
        property: 'article:author',
        content: articleData.author?.name || 'Anonymous'
      },
      {
        property: 'article:section',
        content: articleData.categories?.[0]?.title || 'Blog'
      },
      ...(articleData.categories?.map(category => ({
        property: 'article:tag',
        content: category.title
      })) || []),
      
      // Twitter Card meta tags
      {
        name: 'twitter:card',
        content: 'summary_large_image'
      },
      {
        name: 'twitter:site',
        content: '@yourtwitterhandle' // Replace with your Twitter handle
      },
      {
        name: 'twitter:creator',
        content: '@yourtwitterhandle' // Replace with your Twitter handle
      },
      {
        name: 'twitter:title',
        content: articleData.title
      },
      {
        name: 'twitter:description',
        content: articleData.excerpt || `Read ${articleData.title} by ${articleData.author?.name || 'Anonymous'}`
      },
      {
        name: 'twitter:image',
        content: articleData.mainImage?.asset?.url || '/default-twitter-image.jpg'
      },
      {
        name: 'twitter:image:alt',
        content: articleData.mainImage?.alt || articleData.title
      },
      
      // Additional SEO meta tags
      {
        name: 'robots',
        content: 'index, follow'
      },
      {
        name: 'googlebot',
        content: 'index, follow'
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1'
      },
      {
        name: 'theme-color',
        content: '#ffffff'
      }
    ],
    
    // Canonical URL
    link: [
      {
        rel: 'canonical',
        href: currentUrl
      },
      // Preload the main image for better performance
      ...(articleData.mainImage?.asset?.url ? [{
        rel: 'preload',
        as: "image" as const,
        href: articleData.mainImage.asset.url
      }] : [])
    ],
    
    // JSON-LD structured data for better SEO
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: articleData.title,
          description: articleData.excerpt,
          image: articleData.mainImage?.asset?.url,
          author: {
            '@type': 'Person',
            name: articleData.author?.name || 'Anonymous',
            image: articleData.author?.image
          },
          publisher: {
            '@type': 'Organization',
            name: 'Your Blog Name', // Replace with your blog name
            logo: {
              '@type': 'ImageObject',
              url: '/logo.png' // Replace with your logo URL
            }
          },
          datePublished: articleData.publishedAt,
          dateModified: articleData.publishedAt,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': currentUrl
          },
          articleSection: articleData.categories?.[0]?.title || 'Blog',
          keywords: articleData.categories?.map(cat => cat.title).join(', '),
          wordCount: articleData.estimatedReadingTime ? articleData.estimatedReadingTime * 200 : 1000, // Estimate word count
          timeRequired: `PT${articleData.estimatedReadingTime || 5}M`
        })
      }
    ]
  })
}

</script>

<template>
  <NuxtLayout name="base-layout">
    <div v-if="article" class="article-container">
      <!-- Article Header -->
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article class="pt-8 pb-16">
          <!-- Categories -->
          <div v-if="article.categories?.length" class="mb-6">
            <div class="flex gap-2 flex-wrap">
              <span v-for="category in article.categories" :key="category.slug.current"
                class="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors">
                {{ category.title }}
              </span>
            </div>
          </div>

          <!-- Article Title -->
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight font-serif">
            {{ article.title }}
          </h1>

          <!-- Article Excerpt -->
          <p v-if="article.excerpt" class="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed font-light">
            {{ article.excerpt }}
          </p>

          <!-- Author Info & Meta -->
          <div class="flex items-center gap-4 py-6 border-t border-b border-gray-200 mb-8">
            <div class="flex items-center gap-3 flex-1">
              <!-- Author Avatar -->
              <div v-if="article.author?.image" class="w-12 h-12 rounded-full overflow-hidden">
                <img :src="article.author.image" :alt="article.author.name" class="w-full h-full object-cover">
              </div>
              <div v-else class="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
                <span class="text-lg font-medium text-gray-600">{{ article.author?.name?.[0] || 'A' }}</span>
              </div>

              <!-- Author Details -->
              <div>
                <div class="font-medium text-gray-900">{{ article.author?.name || 'Anonymous' }}</div>
                <div class="flex items-center gap-3 text-sm text-gray-500">
                  <span>{{ new Date(article.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  }) }}</span>
                  <span v-if="article.estimatedReadingTime">·</span>
                  <span v-if="article.estimatedReadingTime">{{ article.estimatedReadingTime }} min read</span>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex items-center gap-3">
              <button class="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z">
                  </path>
                </svg>
              </button>
              <button class="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z">
                  </path>
                </svg>
              </button>
            </div>
          </div>
        </article>
      </div>

      <!-- Main Image -->
      <div v-if="article.mainImage" class="mb-12">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="aspect-[16/9] rounded-lg overflow-hidden">
            <img :src="article.mainImage.asset.url" :alt="article.mainImage.alt || article.title"
              class="w-full h-full object-cover">
          </div>
        </div>
      </div>

      <!-- Article Content -->
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="prose prose-lg prose-gray max-w-none">
          <!-- Placeholder for article body content -->
          <PortableText :value="article.body" />
        </div>
      </div>

      <!-- Author Bio Section -->
      <div v-if="article.author" class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-200">
        <div class="flex items-start gap-4">
          <div v-if="article.author.image" class="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
            <img :src="article.author.image" :alt="article.author.name" class="w-full h-full object-cover">
          </div>
          <div v-else class="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
            <span class="text-xl font-medium text-gray-600">{{ article.author.name?.[0] || 'A' }}</span>
          </div>

          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ article.author.name }}</h3>
            <p class="text-gray-500 italic">Writer and contributor</p>
          </div>
        </div>
      </div>

      <!-- Related Categories -->
      <div v-if="article.categories?.length"
        class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-200">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Topics</h3>
        <div class="flex gap-3 flex-wrap">
          <span v-for="category in article.categories" :key="category.slug.current"
            class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors cursor-pointer">
            {{ category.title }}
          </span>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-else-if="pending" class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="animate-pulse">
        <!-- Categories skeleton -->
        <div class="flex gap-2 mb-6">
          <div class="h-6 bg-gray-200 rounded-full w-16"></div>
          <div class="h-6 bg-gray-200 rounded-full w-20"></div>
        </div>

        <!-- Title skeleton -->
        <div class="h-12 bg-gray-200 rounded w-3/4 mb-6"></div>
        <div class="h-8 bg-gray-200 rounded w-1/2 mb-8"></div>

        <!-- Author info skeleton -->
        <div class="flex items-center gap-3 py-6 border-t border-b border-gray-200 mb-8">
          <div class="w-12 h-12 bg-gray-200 rounded-full"></div>
          <div>
            <div class="h-4 bg-gray-200 rounded w-24 mb-2"></div>
            <div class="h-3 bg-gray-200 rounded w-32"></div>
          </div>
        </div>

        <!-- Image skeleton -->
        <div class="aspect-[16/9] bg-gray-200 rounded-lg mb-12"></div>

        <!-- Content skeleton -->
        <div class="space-y-4">
          <div class="h-4 bg-gray-200 rounded w-full"></div>
          <div class="h-4 bg-gray-200 rounded w-5/6"></div>
          <div class="h-4 bg-gray-200 rounded w-4/5"></div>
        </div>
      </div>
    </div>

    <!-- Error State (This shouldn't normally show as Nuxt will handle 404 automatically) -->
    <div v-else-if="error" class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div class="mb-8">
        <h1 class="text-6xl font-bold text-gray-300 mb-4">404</h1>
        <h2 class="text-2xl font-semibold text-gray-700 mb-4">Article Not Found</h2>
        <p class="text-gray-600 mb-8">The article you're looking for doesn't exist or has been removed.</p>
        <NuxtLink to="/" class="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
          ← Back to Home
        </NuxtLink>
      </div>
    </div>
  </NuxtLayout>
</template>

<style scoped>
/* Article container */
.article-container {
  min-height: 100vh;
}

/* Typography improvements - consistent with index page */
h1,
h2,
h3 {
  font-feature-settings: "kern" 1, "liga" 1;
}

/* Smooth transitions */
* {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

/* Image aspect ratio */
.aspect-\[16\/9\] {
  aspect-ratio: 16 / 9;
}

/* Button hover effects */
button:hover svg {
  transform: scale(1.1);
}

/* Loading animation */
@keyframes pulse {
  50% {
    opacity: .5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}



/* Medium-style focus states */
button:focus {
  outline: 2px solid rgb(59 130 246);
  outline-offset: 2px;
}

/* Category tags consistent with index page */
span[class*="bg-gray-100"] {
  transition: all 0.2s ease-in-out;
}

span[class*="bg-gray-100"]:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>
