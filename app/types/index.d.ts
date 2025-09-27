export type Article = {
    _id: string
    title: string
    slug: { current: string }
    publishedAt: string
    excerpt?: string
    body?: any[] // Portable Text content
    author?: {
        name: string
        image?: string
    }
    mainImage?: {
        asset: {
            url: string
        }
        alt?: string
    }
    categories?: Array<{
        title: string
        slug: { current: string }
    }>
    estimatedReadingTime?: number
}