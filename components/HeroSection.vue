<template>
  <section class="relative overflow-hidden bg-navy text-on-navy on-navy py-14 md:py-20 lg:py-24">
    <div class="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 lg:gap-x-8">
        <div class="lg:col-span-7 xl:col-span-8">
          <h1 class="max-w-[20ch] text-[clamp(2.125rem,4.5vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-on-navy">
            Mechanical, fire protection and <span class="whitespace-nowrap">air-conditioning</span> works for commercial and industrial sites.
          </h1>

          <p class="mt-6 max-w-[68ch] text-on-navy-muted">
            J4MAX Builders Inc. delivers HVAC, ventilation, plumbing, fire protection and mechanical works across the Philippines, from our base in Biñan City, Laguna.
          </p>

          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="mailto:j4maxbuildersinc@gmail.com?subject=Quote%20request"
              class="inline-flex min-h-12 w-full items-center justify-center bg-cyan px-6 py-3 text-base font-bold text-navy transition-colors duration-150 hover:bg-on-navy sm:w-auto"
            >
              Email for a quote
            </a>
            <a
              href="tel:+63283631450"
              class="inline-flex min-h-12 w-full items-center justify-center border border-on-navy px-6 py-3 text-base font-bold text-on-navy transition-colors duration-150 hover:bg-navy-raised sm:w-auto"
            >
              Call (02) 8363-1450
            </a>
          </div>

          <dl class="mt-10 grid grid-cols-2 border-t border-l border-on-navy-muted/40 sm:grid-cols-3 md:mt-12">
            <div
              v-for="fact in facts"
              :key="fact.label"
              class="border-r border-b border-on-navy-muted/40 px-3.5 py-3"
            >
              <dt class="text-xs font-medium uppercase tracking-[0.06em] text-on-navy-muted">
                {{ fact.label }}
              </dt>
              <dd class="mt-1 text-sm font-medium text-on-navy [font-variant-numeric:tabular-nums]">
                {{ fact.value }}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>

    <div
      aria-hidden="true"
      class="pointer-events-none mt-10 ml-auto mr-5 w-52 sm:w-64 lg:absolute lg:top-1/2 lg:-right-10 lg:mt-0 lg:mr-0 lg:ml-0 lg:w-[27rem] lg:-translate-y-1/2 xl:-right-14 xl:w-[36rem]"
    >
      <BrandMark
        decorative
        animated
        class="block h-auto w-full [--brand-mark-navy:var(--color-navy-raised)] [--brand-mark-cyan:var(--color-cyan)]"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
const facts = [
  { label: 'Firm', value: 'J4MAX Builders Inc.' },
  { label: 'Established', value: 'Dec 2019 (as J4MAX Engineering Services)' },
  { label: 'Incorporated', value: 'Aug 2024, SEC' },
  { label: 'Office', value: 'Biñan City, Laguna' },
  { label: 'Phone', value: '(02) 8363-1450' },
  { label: 'Mobile', value: '+63 917 543 0021' },
]
</script>
