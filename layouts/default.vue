<template>
  <div class="min-h-screen flex flex-col bg-white text-ink">
    <header class="sticky top-0 z-40 bg-white border-b border-rule">
      <div class="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4">
        <NuxtLink to="/" class="inline-flex min-h-11 items-center gap-2.5 text-navy shrink-0">
          <BrandMark decorative class="h-7 w-auto shrink-0" />
          <span class="text-sm sm:text-base font-bold tracking-[0.02em] uppercase">J4MAX BUILDERS INC.</span>
        </NuxtLink>

        <nav aria-label="Primary" class="hidden md:flex items-center gap-7">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="inline-flex min-h-11 items-center text-sm font-medium text-ink-muted hover:text-navy transition-colors duration-150 motion-reduce:transition-none"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <NuxtLink
          to="#contact"
          class="hidden md:inline-flex min-h-11 items-center justify-center px-4 text-sm font-bold text-on-navy bg-navy hover:bg-navy-deep rounded-[2px] transition-colors duration-150 motion-reduce:transition-none shrink-0"
        >
          Request a quote
        </NuxtLink>

        <button
          ref="menuButtonRef"
          type="button"
          class="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-navy hover:bg-paper rounded-[2px] transition-colors duration-150 motion-reduce:transition-none"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="menuOpen = !menuOpen"
        >
          <UIcon :name="menuOpen ? 'i-lucide-x' : 'i-lucide-menu'" class="w-6 h-6" aria-hidden="true" />
        </button>
      </div>

      <nav
        v-show="menuOpen"
        id="mobile-nav"
        aria-label="Mobile"
        class="md:hidden border-t border-rule bg-white"
      >
        <div class="max-w-6xl mx-auto px-5 py-4 flex flex-col">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="min-h-12 flex items-center text-base font-medium text-ink hover:text-navy border-b border-rule last:border-b-0 transition-colors duration-150 motion-reduce:transition-none"
            @click="closeMenu(false)"
          >
            {{ link.label }}
          </NuxtLink>
          <NuxtLink
            to="#contact"
            class="mt-4 min-h-12 inline-flex items-center justify-center px-5 py-3 text-base font-bold text-on-navy bg-navy hover:bg-navy-deep rounded-[2px] transition-colors duration-150 motion-reduce:transition-none"
            @click="closeMenu(false)"
          >
            Request a quote
          </NuxtLink>
        </div>
      </nav>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="bg-navy-deep text-on-navy on-navy">
      <div class="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-16">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div class="md:col-span-12 lg:col-span-5">
            <NuxtLink to="/" class="inline-flex min-h-11 items-center gap-2.5 text-on-navy">
              <BrandMark decorative class="h-7 w-auto shrink-0 [--brand-mark-navy:var(--color-navy-raised)]" />
              <span class="text-base font-bold tracking-[0.02em] uppercase">J4MAX BUILDERS INC.</span>
            </NuxtLink>
            <p class="mt-4 text-sm text-on-navy-muted max-w-sm leading-relaxed">
              Providing innovative and sustainable engineering solutions with excellence and integrity.
            </p>
          </div>

          <div class="md:col-span-8 lg:col-span-5">
            <h2 class="text-sm font-bold tracking-[0.04em] uppercase text-on-navy mb-4">Contact</h2>
            <ul class="space-y-1 text-sm text-on-navy-muted">
              <li class="flex items-start gap-2.5">
                <UIcon name="i-lucide-map-pin" class="w-4 h-4 mt-3.5 shrink-0 text-cyan" aria-hidden="true" />
                <span class="py-2.5">Block 5-A Lot 16 4th Street Stage 2, Macaria Village 1, Brgy. Canlalay, Biñan City, Laguna</span>
              </li>
              <li class="flex items-start gap-2.5">
                <UIcon name="i-lucide-phone" class="w-4 h-4 mt-3.5 shrink-0 text-cyan" aria-hidden="true" />
                <span>
                  <a href="tel:+63283631450" class="inline-flex min-h-11 items-center hover:text-cyan transition-colors duration-150 motion-reduce:transition-none">(02) 8363-1450</a>
                  <span aria-hidden="true" class="mx-1.5 text-on-navy-muted/60">/</span>
                  <a href="tel:+639175430021" class="inline-flex min-h-11 items-center hover:text-cyan transition-colors duration-150 motion-reduce:transition-none">+63 917 543 0021</a>
                </span>
              </li>
              <li class="flex items-start gap-2.5">
                <UIcon name="i-lucide-mail" class="w-4 h-4 mt-3.5 shrink-0 text-cyan" aria-hidden="true" />
                <a href="mailto:j4maxbuildersinc@gmail.com" class="hover:text-cyan transition-colors duration-150 motion-reduce:transition-none break-all inline-flex min-h-11 items-center">
                  j4maxbuildersinc@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div class="md:col-span-4 lg:col-span-2">
            <h2 class="text-sm font-bold tracking-[0.04em] uppercase text-on-navy mb-4">Navigation</h2>
            <ul class="text-sm text-on-navy-muted">
              <li v-for="link in navLinks" :key="link.to">
                <NuxtLink :to="link.to" class="inline-flex min-h-11 items-center hover:text-cyan transition-colors duration-150 motion-reduce:transition-none">
                  {{ link.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <div class="mt-12 pt-6 border-t border-white/15 text-sm text-on-navy-muted">
          &copy; {{ currentYear }} J4MAX Builders Inc. All rights reserved.
        </div>
      </div>
    </footer>

    <Analytics />
  </div>
</template>

<script setup lang="ts">
import { Analytics } from '@vercel/analytics/nuxt'

const navLinks = [
  { label: 'Services', to: '#services' },
  { label: 'Projects', to: '#projects' },
  { label: 'About', to: '#about' },
  { label: 'Contact', to: '#contact' },
]

const currentYear = new Date().getFullYear()
const route = useRoute()
const menuOpen = ref(false)
const menuButtonRef = ref<HTMLButtonElement | null>(null)

function closeMenu(restoreFocus: boolean) {
  menuOpen.value = false
  if (restoreFocus) {
    nextTick(() => {
      menuButtonRef.value?.focus()
    })
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && menuOpen.value) {
    closeMenu(true)
  }
}

watch(
  () => route.hash,
  () => {
    menuOpen.value = false
  },
)

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>
