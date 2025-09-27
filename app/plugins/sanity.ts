// plugins/sanity.ts
import { defineNuxtPlugin } from '#app'
import { createClient } from '@sanity/client'

export default defineNuxtPlugin(() => {
  const { public: publicConfig } = useRuntimeConfig()
  
  const config = {
    projectId: publicConfig.sanityProjectId,
    dataset: publicConfig.sanityDataset,
    apiVersion: publicConfig.sanityApiVersion,
    useCdn: false, // Set to false for development to avoid CORS issues
    perspective: 'published' as const, // Use 'previewDrafts' if you want to see draft content
    stega: false, // Disable stega for now
  }

  const client = createClient(config)
  
  return {
    provide: {
      sanity: client
    }
  }
})
