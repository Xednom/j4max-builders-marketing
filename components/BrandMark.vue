<template>
  <svg
    viewBox="72 73 359 294"
    :role="decorative ? undefined : 'img'"
    :aria-label="decorative ? undefined : 'J4MAX Builders Inc.'"
    :aria-hidden="decorative ? 'true' : undefined"
    :class="['brand-mark', { 'brand-mark--animated': animated }]"
  >
    <path
      class="brand-mark__step"
      fill="var(--brand-mark-navy, var(--color-navy, #020181))"
      d="M350 88V367H72L164 275H256V184Z"
    />
    <rect
      class="brand-mark__bar"
      x="360"
      y="73"
      width="71"
      height="294"
      fill="var(--brand-mark-cyan, var(--color-cyan, #27D0FC))"
    />
  </svg>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    decorative?: boolean
    animated?: boolean
  }>(),
  {
    decorative: false,
    animated: false,
  },
)
</script>

<style scoped>
.brand-mark--animated .brand-mark__step {
  animation: brand-mark-rise 700ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.brand-mark--animated .brand-mark__bar {
  transform-box: fill-box;
  transform-origin: bottom;
  animation: brand-mark-grow 700ms cubic-bezier(0.16, 1, 0.3, 1) 120ms both;
}

@keyframes brand-mark-rise {
  from {
    clip-path: inset(100% 0 0 0);
  }
  to {
    clip-path: inset(0);
  }
}

@keyframes brand-mark-grow {
  from {
    transform: scaleY(0);
  }
  to {
    transform: scaleY(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .brand-mark--animated .brand-mark__step,
  .brand-mark--animated .brand-mark__bar {
    animation: none;
  }
}
</style>
