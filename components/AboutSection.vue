<template>
  <section id="about" class="bg-paper py-20 text-ink md:py-28">
    <div class="mx-auto max-w-6xl px-5 md:px-8">
      <h2 class="text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-balance text-navy">
        About J4MAX
      </h2>

      <div class="mt-10 grid grid-cols-1 gap-12 lg:mt-12 lg:grid-cols-12 lg:gap-x-12">
        <div class="lg:col-span-5">
          <ol class="border-t border-rule">
            <li class="flex flex-col gap-1 border-b border-rule py-4 sm:flex-row sm:items-baseline sm:gap-6">
              <time
                datetime="2019-12"
                class="w-24 shrink-0 text-sm font-bold text-navy [font-variant-numeric:tabular-nums]"
              >
                Dec 2019
              </time>
              <span class="text-[1.0625rem] leading-[1.6] text-ink">
                Founded as J4MAX Engineering Services
              </span>
            </li>
            <li class="flex flex-col gap-1 border-b border-rule py-4 sm:flex-row sm:items-baseline sm:gap-6">
              <time
                datetime="2024-08"
                class="w-24 shrink-0 text-sm font-bold text-navy [font-variant-numeric:tabular-nums]"
              >
                Aug 2024
              </time>
              <span class="text-[1.0625rem] leading-[1.6] text-ink">
                Incorporated with the SEC as J4MAX Builders Inc.
              </span>
            </li>
          </ol>

          <p class="mt-8 max-w-[68ch] text-[1.0625rem] leading-[1.6] text-ink">
            We are dedicated to providing comprehensive solutions tailored to the needs of the construction and industrial sectors. Our team of experienced engineers focuses on delivering high-quality products at competitive prices, complemented by exceptional technical support.
          </p>
        </div>

        <div class="lg:col-span-7">
          <div class="divide-y divide-rule border-t border-b border-rule">
            <div class="py-5">
              <h3 class="text-[1.25rem] font-bold text-navy">Mission</h3>
              <p class="mt-2 max-w-[68ch] text-[1.0625rem] leading-[1.6] text-ink">
                To become the most reliable company by providing outstanding services, creating employment, and delivering innovative products of excellent craftsmanship.
              </p>
            </div>
            <div class="py-5">
              <h3 class="text-[1.25rem] font-bold text-navy">Vision</h3>
              <p class="mt-2 max-w-[68ch] text-[1.0625rem] leading-[1.6] text-ink">
                To provide innovative and sustainable engineering solutions with excellence and integrity, serving communities and honoring God in all our endeavors.
              </p>
            </div>
          </div>

          <div class="mt-12">
            <h3 class="text-[1.25rem] font-bold text-navy">Core Values</h3>
            <dl class="mt-5 grid grid-cols-1 border-t border-rule md:grid-cols-2 md:gap-x-8">
              <div
                v-for="value in values"
                :key="value.title"
                class="border-b border-rule py-4"
              >
                <dt class="text-base font-bold text-navy">{{ value.title }}</dt>
                <dd class="mt-1 text-sm font-medium leading-relaxed text-ink-muted">
                  {{ value.description }}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div class="mt-16 border-t border-rule pt-12 md:mt-20 md:pt-14">
        <h3 class="text-[1.25rem] font-bold text-navy">Leadership</h3>
        <ul class="mt-6 grid grid-cols-1 divide-y divide-rule border-t border-b border-rule md:grid-cols-3 md:divide-x md:divide-y-0">
          <li
            v-for="leader in leaders"
            :key="leader.name"
            class="py-6 md:px-6 md:first:pl-0 md:last:pr-0"
          >
            <img
              :src="leader.photo"
              :alt="leader.name"
              width="160"
              height="160"
              loading="lazy"
              class="h-40 w-40 max-w-full rounded-[2px] object-cover"
            />
            <p class="mt-4 text-base font-bold text-navy">{{ leader.name }}</p>
            <p class="mt-1 text-sm font-medium text-ink-muted">{{ leader.role }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const values = [
  { title: 'Integrity', description: 'Upholding the highest standards of honesty and ethics.' },
  { title: 'Customer Focus', description: 'Striving to exceed expectations and build lasting relationships.' },
  { title: 'Innovation', description: 'Encouraging creativity and continuous improvement.' },
  { title: 'Excellence', description: 'Committed to delivering the best results with quality and efficiency.' },
  { title: 'Teamwork', description: 'Collaboration and mutual respect are the foundations of our success.' },
  { title: 'Accountability', description: 'Taking ownership of our actions and results.' },
  { title: 'Sustainability', description: 'Operating responsibly and reducing environmental impact.' },
]

const leaders = [
  {
    name: 'Engr. John Darwin Montaño',
    role: 'President, Professional Mechanical Engineer',
    photo: '/team/john-darwin-montano.webp',
  },
  {
    name: 'Rechie Marinduque',
    role: 'Operations Manager',
    photo: '/team/rechie-marinduque.webp',
  },
  {
    name: 'Jerry Requizo',
    role: 'Engineering Head',
    photo: '/team/jerry-requizo.webp',
  },
]
</script>
