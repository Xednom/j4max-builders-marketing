<template>
  <section id="contact" aria-labelledby="contact-heading" class="bg-navy text-on-navy on-navy py-20 md:py-28">
    <div class="mx-auto max-w-6xl px-5 md:px-8">
      <div class="max-w-2xl">
        <h2
          id="contact-heading"
          class="text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-on-navy"
        >
          Request a quote
        </h2>
        <p class="mt-4 max-w-[68ch] text-on-navy-muted">
          Tell us the site, the scope and your timeline. We reply by email or phone.
        </p>
      </div>

      <dl class="mt-12 grid grid-cols-1 gap-y-10 border-t border-on-navy-muted/30 pt-10 md:mt-14 lg:grid-cols-12 lg:gap-x-12">
        <div class="lg:col-span-5">
          <dt class="text-sm font-medium uppercase tracking-[0.06em] text-on-navy-muted">
            Phone
          </dt>
          <dd class="mt-3 flex flex-col items-start gap-1">
            <a
              href="tel:+63283631450"
              class="inline-flex min-h-12 items-center text-2xl font-bold tracking-[-0.02em] text-on-navy underline decoration-cyan underline-offset-4 transition-colors duration-150 hover:text-cyan motion-reduce:transition-none [font-variant-numeric:tabular-nums] md:text-3xl"
            >
              (02) 8363-1450
            </a>
            <a
              href="tel:+639175430021"
              class="inline-flex min-h-12 items-center text-2xl font-bold tracking-[-0.02em] text-on-navy underline decoration-cyan underline-offset-4 transition-colors duration-150 hover:text-cyan motion-reduce:transition-none [font-variant-numeric:tabular-nums] md:text-3xl"
            >
              +63 917 543 0021
            </a>
          </dd>
        </div>

        <div class="lg:col-span-7">
          <dt class="text-sm font-medium uppercase tracking-[0.06em] text-on-navy-muted">
            Email
          </dt>
          <dd class="mt-3 flex flex-col items-start gap-1">
            <a
              href="mailto:j4maxbuildersinc@gmail.com"
              class="inline-flex min-h-12 items-center break-words text-lg font-bold tracking-[-0.01em] text-on-navy underline decoration-cyan underline-offset-4 transition-colors duration-150 hover:text-cyan motion-reduce:transition-none md:text-2xl"
            >
              <span>j4maxbuildersinc@<wbr>gmail.com</span>
            </a>
            <a
              href="mailto:j4maxbuildersincorporated@outlook.com"
              class="inline-flex min-h-12 items-center break-words text-lg font-bold tracking-[-0.01em] text-on-navy underline decoration-cyan underline-offset-4 transition-colors duration-150 hover:text-cyan motion-reduce:transition-none md:text-2xl"
            >
              <span>j4maxbuildersincorporated@<wbr>outlook.com</span>
            </a>
          </dd>
        </div>

        <div class="border-t border-on-navy-muted/30 pt-8 lg:col-span-12">
          <dt class="text-sm font-medium uppercase tracking-[0.06em] text-on-navy-muted">
            Office
          </dt>
          <dd class="mt-3 flex flex-col gap-3 lg:flex-row lg:items-baseline lg:justify-between lg:gap-8">
            <p class="max-w-[68ch] text-on-navy">
              {{ address }}
            </p>
            <a
              :href="mapsUrl"
              target="_blank"
              rel="noopener"
              class="inline-flex min-h-12 shrink-0 items-center gap-2 text-base font-bold text-on-navy underline decoration-cyan underline-offset-4 transition-colors duration-150 hover:text-cyan motion-reduce:transition-none"
            >
              <span>Open in Google Maps</span>
              <span class="sr-only"> (opens in new tab)</span>
              <UIcon name="i-lucide-arrow-up-right" class="size-4 shrink-0" aria-hidden="true" />
            </a>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
const address =
  'Block 5-A Lot 16 4th Street Stage 2, Macaria Village 1, Brgy. Canlalay, Biñan City, Laguna'
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
</script>
