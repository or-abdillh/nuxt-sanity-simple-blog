import type { SanityClient } from "@sanity/client";
import type { Article } from "~/types";

/**
 * Service class for interacting with articles stored in Sanity CMS.
 *
 * Provides methods to fetch articles and their associated data using GROQ queries.
 * Utilizes the Sanity client instance from the Nuxt application context.
 *
 * @remarks
 * This service is designed to be used within a Nuxt application configured with Sanity.
 *
 * @example
 * ```typescript
 * const articleService = new ArticleService();
 * const articles = await articleService.getAllArticles();
 * ```
 */
export class ArticleService {

    private client: SanityClient

    constructor() {

        this.client = useNuxtApp().$sanity
    }

    /**
     * Fetches all articles from the Sanity CMS.
     *
     * Executes a GROQ query to retrieve articles with their essential fields,
     * including ID, title, slug, publication date, excerpt, author details,
     * main image, categories, and estimated reading time.
     *
     * @returns {Promise<Article[]>} A promise that resolves to an array of articles.
     * If an error occurs during fetching, returns an empty array.
     */
    public async getAllArticles(): Promise<Article[]> {

        try {
            // GROQ query to fetch all articles with necessary fields
            const query = `*[_type == "article"]{
            _id,
            title,
            slug,
            publishedAt,
            excerpt,
            author {
                name,
                "image": image.asset->url
            },
            mainImage {
                "asset": {
                "url": asset.asset->url
                },
                alt
            },
            categories[] {
                title,
                slug
            },
            estimatedReadingTime
        }`

            // Execute the query using the Sanity client
            const data = await this.client.fetch<Article[]>(query)

            return data
        } catch (error) {
            console.error("Error fetching articles:", error)
            return []
        }
        
    }

    /**
     * Fetches a single article by its slug from the Sanity CMS.
     *
     * Executes a GROQ query to retrieve a specific article using its slug identifier.
     * Returns the article with all essential fields including content body,
     * author details, images, categories, and metadata.
     *
     * @param {string} slug - The slug identifier of the article to fetch.
     * @returns {Promise<Article | null>} A promise that resolves to the article object if found,
     * or null if the article doesn't exist or an error occurs.
     * 
     * @example
     * ```typescript
     * const article = await articleService.getArticleBySlug('my-article-slug');
     * if (article) {
     *   console.log(article.title);
     * }
     * ```
     */
    public async getArticleBySlug(slug: string): Promise<Article | null> {

        try {
            // GROQ query to fetch a single article by slug with all necessary fields
            const query = `*[_type == "article" && slug.current == $slug][0]{
            _id,
            title,
            slug,
            publishedAt,
            excerpt,
            body,
            author {
                name,
                "image": image.asset->url,
                bio
            },
            mainImage {
                "asset": {
                "url": asset.asset->url
                },
                alt,
                caption
            },
            categories[] {
                title,
                slug,
            },
            estimatedReadingTime,
        }`

            // Execute the query with slug parameter
            const data = await this.client.fetch<Article | null>(query, { slug })

            return data
        } catch (error) {
            console.error(`Error fetching article with slug '${slug}':`, error)
            return null
        }
        
    }
}