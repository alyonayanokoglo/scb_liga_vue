export default defineNuxtConfig({
  compatibilityDate: '2025-03-26',
  devtools: { enabled: false },

  app: {
    head: {
      title: 'Совкомбанк Лига — Карьерный фест',
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        { property: 'og:title', content: 'Совкомбанк Лига — Карьерный фест' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://static.tildacdn.com/tild3462-3031-4863-b133-656266376164/_1.svg' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: 'https://static.tildacdn.com/tild6364-6136-4032-b666-366630386536/photo.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap',
        },
      ],
    },
  },

  css: ['~/assets/css/main.css'],
})
