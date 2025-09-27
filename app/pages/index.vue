<script setup lang="ts">

import { ArticleService } from '~/services/article.service'
import type { Article } from '~/types'

useHead({
  title: 'Home - My Blog',
  meta: [
    { name: 'description', content: 'Welcome to my blog where I share stories, insights, and updates on various topics.' },
    { name: 'keywords', content: 'blog, articles, stories, insights, updates' },
    { name: 'author', content: 'Your Name' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ]
})

// service
const articleService = new ArticleService()

// refs
const posts = ref<Article[]>([])

// hook
onMounted(async () => {

  // fetch posts
  posts.value = await articleService.getAllArticles()
})

</script>

<template>
  <NuxtLayout name="base-layout">
    <!-- Header Section -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center py-16 border-b border-gray-200">
        <h1 class="text-5xl md:text-6xl font-serif text-gray-900 mb-4">Stories</h1>
        <p class="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover stories, thinking, and expertise from writers on any topic.
        </p>
      </div>

      <!-- Posts Grid -->
      <div class="py-12">
        <div class="grid gap-8 md:gap-12">
          <!-- Featured Post (First Post) -->
          <article v-if="posts.length > 0 && posts[0]" class="border-b border-gray-200 pb-12">
            <nuxt-link :to="`/${posts[0].slug.current}`" class="group block">
              <div class="grid md:grid-cols-2 gap-8 items-center">
                <!-- Content -->
                <div class="order-2 md:order-1">
                  <div class="flex items-center gap-3 mb-4">
                    <div v-if="posts[0].author?.image" class="w-8 h-8 rounded-full overflow-hidden">
                      <img :src="posts[0].author.image" :alt="posts[0].author.name" class="w-full h-full object-cover">
                    </div>
                    <div v-else class="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                      <span class="text-sm font-medium text-gray-600">{{ posts[0].author?.name?.[0] || 'A' }}</span>
                    </div>
                    <span class="text-sm text-gray-600">{{ posts[0].author?.name || 'Anonymous' }}</span>
                  </div>

                  <h1
                    class="text-3xl md:text-4xl font-bold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors leading-tight">
                    {{ posts[0].title }}
                  </h1>

                  <p v-if="posts[0].excerpt" class="text-lg text-gray-600 mb-6 leading-relaxed">
                    {{ posts[0].excerpt }}
                  </p>

                  <div class="flex items-center gap-4 text-sm text-gray-500">
                    <span>{{ new Date(posts[0].publishedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    }) }}</span>
                    <span v-if="posts[0].estimatedReadingTime">·</span>
                    <span v-if="posts[0].estimatedReadingTime">{{ posts[0].estimatedReadingTime }} min read</span>
                  </div>

                  <div v-if="posts[0].categories?.length" class="flex gap-2 mt-4">
                    <span v-for="category in posts[0].categories" :key="category.slug.current"
                      class="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors">
                      {{ category.title }}
                    </span>
                  </div>
                </div>

                <!-- Image -->
                <div v-if="posts[0].mainImage" class="order-1 md:order-2">
                  <div class="aspect-[4/3] rounded-lg overflow-hidden">
                    <img :src="posts[0].mainImage.asset.url" :alt="posts[0].mainImage.alt || posts[0].title"
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
                  </div>
                </div>
              </div>
            </nuxt-link>
          </article>

          <!-- Other Posts -->
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <article v-for="(post, index) in posts.slice(1)" :key="post._id" class="group cursor-pointer">
              <nuxt-link :to="`/${post.slug.current}`" class="block">
                <!-- Image -->
                <div v-if="post.mainImage" class="aspect-[3/2] rounded-lg overflow-hidden mb-4">
                  <img :src="post.mainImage.asset.url" :alt="post.mainImage.alt || post.title"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
                </div>

                <!-- Content -->
                <div>
                  <div class="flex items-center gap-3 mb-3">
                    <div v-if="post.author?.image" class="w-6 h-6 rounded-full overflow-hidden">
                      <img :src="post.author.image" :alt="post.author.name" class="w-full h-full object-cover">
                    </div>
                    <div v-else class="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center">
                      <span class="text-xs font-medium text-gray-600">{{ post.author?.name?.[0] || 'A' }}</span>
                    </div>
                    <span class="text-sm text-gray-600">{{ post.author?.name || 'Anonymous' }}</span>
                  </div>

                  <h2
                    class="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors leading-snug">
                    {{ post.title }}
                  </h2>

                  <p v-if="post.excerpt" class="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                    {{ post.excerpt }}
                  </p>

                  <div class="flex items-center gap-3 text-sm text-gray-500">
                    <span>{{ new Date(post.publishedAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric'
                    }) }}</span>
                    <span v-if="post.estimatedReadingTime">·</span>
                    <span v-if="post.estimatedReadingTime">{{ post.estimatedReadingTime }} min read</span>
                  </div>

                  <div v-if="post.categories?.length" class="flex gap-2 mt-3">
                    <span v-for="category in post.categories.slice(0, 2)" :key="category.slug.current"
                      class="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full truncate ...">
                      {{ category.title }}
                    </span>
                  </div>
                </div>
              </nuxt-link>
            </article>
          </div>
        </div>

        <!-- Loading State -->
        <div v-if="posts.length === 0" class="text-center py-12">
          <div class="animate-pulse">
            <div class="h-8 bg-gray-200 rounded w-48 mx-auto mb-4"></div>
            <div class="h-4 bg-gray-200 rounded w-32 mx-auto"></div>
          </div>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<style scoped>
/* Line clamp utility for text truncation */
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Custom hover effects */
.group:hover .group-hover\:scale-105 {
  transform: scale(1.05);
}

.group:hover .group-hover\:text-gray-700 {
  color: rgb(55 65 81);
}

/* Smooth transitions */
* {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

/* Typography improvements */
h1,
h2 {
  font-feature-settings: "kern" 1, "liga" 1;
}

/* Image aspect ratio fallback */
.aspect-\[4\/3\] {
  aspect-ratio: 4 / 3;
}

.aspect-\[3\/2\] {
  aspect-ratio: 3 / 2;
}

/* Responsive grid improvements */
@media (min-width: 768px) {
  .md\:grid-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .lg\:grid-cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
