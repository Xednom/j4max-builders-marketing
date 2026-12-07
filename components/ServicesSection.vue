<template>
  <section id="services" class="bg-paper py-20 text-ink md:py-28">
    <div class="mx-auto max-w-6xl px-5 md:px-8">
      <h2 class="text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-balance text-navy">
        Services
      </h2>

      <ul class="mt-10 grid grid-cols-1 lg:mt-12 lg:grid-cols-2 lg:gap-x-12">
        <li
          v-for="service in services"
          :key="service.name"
          class="flex items-start gap-4 border-t border-rule py-6"
        >
          <UIcon
            :name="service.icon"
            class="mt-0.5 size-6 shrink-0 text-navy [&_svg]:stroke-[1.5]"
            aria-hidden="true"
          />
          <div class="min-w-0">
            <h3 class="text-[1.25rem] font-bold leading-snug text-navy">
              {{ service.name }}
            </h3>
            <p
              v-if="service.recentWork"
              class="mt-2 max-w-[68ch] text-sm font-medium leading-relaxed text-ink-muted"
            >
              Recent work: {{ service.recentWork }}
            </p>
          </div>
        </li>
      </ul>

      <div class="mt-4 border-t border-rule pt-8">
        <a
          href="#projects"
          class="inline-flex min-h-11 items-center gap-2 text-base font-bold text-navy underline decoration-rule underline-offset-4 transition-colors duration-150 hover:decoration-navy"
        >
          <span>See the project register</span>
          <UIcon name="i-lucide-arrow-down" class="size-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Service {
  name: string
  icon: string
  recentWork?: string
}

const services: Service[] = [
  { name: 'Design and Build', icon: 'i-lucide-drafting-compass' },
  {
    name: 'Mechanical Works',
    icon: 'i-lucide-cog',
    recentWork:
      'Infinity Square Mall, Quiapo (mechanical piping); Republic Cement (air compressor supply); Nestlé warehouse, Tarlac (cold room piping)',
  },
  { name: 'Electrical Works', icon: 'i-lucide-zap' },
  {
    name: 'Plumbing and Sanitary',
    icon: 'i-lucide-droplet',
    recentWork: 'Bangko Sentral ng Pilipinas training center',
  },
  {
    name: 'Ventilation System',
    icon: 'i-lucide-wind',
    recentWork:
      'Alabang Public Market Building A; Metro Pacific Investments Corp., 5th floor; Alaska, San Pedro, Laguna (exhaust blower and ducting)',
  },
  {
    name: 'Fire Protection System',
    icon: 'i-lucide-flame',
    recentWork:
      'Infinity Square Mall, Quiapo; Clark Pampanga Airport (fire jockey pump); E.L Laboratories (AFSS)',
  },
  { name: 'Gas Line', icon: 'i-lucide-pipette' },
  { name: 'Medical Gas', icon: 'i-lucide-hospital' },
  {
    name: 'Air-conditioning Supply',
    icon: 'i-lucide-snowflake',
    recentWork:
      '21 ASEAN Summit Villas (294 units); Convergys Philippines (VRF); TelePhilippines (VRF parts)',
  },
  {
    name: 'Preventive Maintenance',
    icon: 'i-lucide-wrench',
    recentWork:
      'TelePhilippines (TP McKinley West, Vertis North); Boehringer Ingelheim (Alabang, Makati); AIG Philippines; Safeway Philtech',
  },
]
</script>
