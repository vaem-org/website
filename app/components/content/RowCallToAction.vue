<template>
  <section class="call-to-action">
    <v-container>
      <div class="cta-card text-center">
        <div class="cta-inner">
          <slot />
        </div>
      </div>
    </v-container>
  </section>
</template>

<style scoped lang="scss">
.call-to-action {
  padding: 4rem 0 1.5rem;
}

.cta-card {
  position: relative;
  overflow: hidden;
  padding: clamp(2rem, 4vw, 3.25rem) clamp(1.5rem, 4vw, 3rem);
  border-radius: var(--vaem-radius-lg);
  background:
    radial-gradient(circle at top center, rgba(224, 72, 184, 0.14), transparent 65%),
    var(--vaem-surface);
  border: 1px solid var(--vaem-border);
}

.cta-inner {
  max-width: 640px;
  margin-inline: auto;

  :deep(p) {
    font-size: clamp(1.05rem, 1.6vw, 1.2rem);
    color: var(--vaem-text-muted);
    margin-bottom: 1.5rem;
  }
}
</style>
