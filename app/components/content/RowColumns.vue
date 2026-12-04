<script setup lang="ts">
defineProps({
  eyebrow: {
    type: String,
    default: '',
  },
  heading: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <section class="feature-section">
    <v-container>
      <div
        v-if="eyebrow || heading"
        class="section-header"
      >
        <p
          v-if="eyebrow"
          class="section-eyebrow"
        >
          {{ eyebrow }}
        </p>
        <h2
          v-if="heading"
          class="section-heading"
        >
          {{ heading }}
        </h2>
      </div>

      <v-row align="stretch">
        <slot />
      </v-row>
    </v-container>
  </section>
</template>

<style scoped lang="scss">
.feature-section {
  padding: 4.5rem 0 2rem;
}

.section-header {
  max-width: 620px;
  margin-bottom: 2.25rem;
}

.section-eyebrow {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--vaem-accent);
  margin-bottom: 0.5rem;
}

.section-heading {
  font-size: clamp(1.65rem, 3vw, 2.25rem);
  font-weight: 700;
  line-height: 1.2;
  margin: 0;
}
</style>
