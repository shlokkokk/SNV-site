import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      // Explicitly welcome AI Search & Answer Engines (ChatGPT, Perplexity, Gemini, Claude, Apple Intelligence)
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Google-Extended',
          'Googlebot',
          'Bingbot',
          'ClaudeBot',
          'anthropic-ai',
          'Applebot',
          'Applebot-Extended',
        ],
        allow: '/',
      },
    ],
    sitemap: 'https://shreenarayanvidhyalay.com/sitemap.xml',
    host: 'https://shreenarayanvidhyalay.com',
  }
}
