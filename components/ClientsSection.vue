<template>
  <section id="clients" aria-labelledby="clients-heading" class="bg-white py-20 md:py-28">
    <div class="mx-auto max-w-6xl px-5 md:px-8">
      <h2
        id="clients-heading"
        class="text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-navy"
      >
        Clients and project sites
      </h2>
      <p class="mt-3 max-w-[68ch] text-ink-muted">
        Companies and sites J4MAX has worked for, directly or as a subcontractor.
      </p>

      <ul class="mt-10 grid grid-cols-2 gap-x-6 border-t border-rule md:mt-12 md:grid-cols-3 lg:grid-cols-4">
        <li
          v-for="client in clients"
          :key="client"
          class="flex items-center border-b border-rule py-4 text-sm font-bold leading-snug text-ink md:py-5 md:text-base"
        >
          {{ client }}
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
const clients = [
  "Golden Arches Development Corporation (McDonald's Philippines)",
  'Boehringer Ingelheim Philippines Inc.',
  'Boehringer Ingelheim Business Services Philippines Inc.',
  'AIG Philippines Insurance Inc.',
  'KDDI Philippines Corporation',
  'Kobelco Compressors and Machinery Philippines Corporation',
  'TelePhilippines Inc.',
  'ULVAC Singapore Pte Ltd, Philippines Branch',
  'Shearwater Health Advisors Inc.',
  'Safeway Philtech Inc.',
  'EL Laboratories Inc.',
  'Euro Product Inc.',
  'PHPC Co Ltd Inc.',
  'JAKA 101 Builders Inc.',
  'KME Design and Construction',
  'Konkrete Construction',
  'JMORD Corporation',
  'Bangko Sentral ng Pilipinas',
  'Nestlé Philippines',
  'Teleperformance',
  'Army Navy',
  "Max's Restaurant",
  'Yellow Cab Pizza Co.',
  'Convergys Philippines',
  'Texas Roadhouse',
]
</script>
