<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup>
// keep in sync with components/ServicesSection.vue
const serviceNames = [
  'Design and Build',
  'Mechanical Works',
  'Electrical Works',
  'Plumbing and Sanitary',
  'Ventilation System',
  'Fire Protection System',
  'Gas Line',
  'Medical Gas',
  'Air-conditioning Supply',
  'Preventive Maintenance'
]

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ConstructionBusiness',
            '@id': 'https://www.j4maxbuilders.com/#business',
            name: 'J4MAX Builders Inc.',
            legalName: 'J4MAX Builders Inc.',
            alternateName: 'J4MAX Engineering Services',
            url: 'https://www.j4maxbuilders.com/',
            logo: 'https://www.j4maxbuilders.com/j4max-logo.jpg',
            image: 'https://www.j4maxbuilders.com/og-image.png',
            foundingDate: '2019-12',
            description: 'HVAC, ventilation, plumbing, fire protection and mechanical works for commercial and industrial sites across the Philippines, from Biñan City, Laguna.',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Block 5-A Lot 16 4th Street Stage 2, Macaria Village 1, Brgy. Canlalay',
              addressLocality: 'Biñan City',
              addressRegion: 'Laguna',
              addressCountry: 'PH'
            },
            telephone: ['+63-2-8363-1450', '+63-917-543-0021'],
            email: ['j4maxbuildersinc@gmail.com', 'j4maxbuildersincorporated@outlook.com'],
            areaServed: { '@type': 'Country', name: 'Philippines' },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Services',
              itemListElement: serviceNames.map(name => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name }
              }))
            }
          },
          {
            '@type': 'WebSite',
            '@id': 'https://www.j4maxbuilders.com/#website',
            url: 'https://www.j4maxbuilders.com/',
            name: 'J4MAX Builders Inc.',
            publisher: { '@id': 'https://www.j4maxbuilders.com/#business' }
          }
        ]
      })
    }
  ]
})
</script>
