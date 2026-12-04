<template>
  <v-container class="doc-container">
    <div class="doc-prose">
      <slot />
    </div>
  </v-container>
</template>

<style scoped lang="scss">
.doc-container {
  padding-top: clamp(2.5rem, 6vw, 4.5rem);
  padding-bottom: 2rem;
}

.doc-prose {
  max-width: 820px;
  margin-inline: auto;

  :deep(h1) {
    font-size: clamp(2rem, 4.2vw, 2.85rem);
    font-weight: 800;
    line-height: 1.15;
    margin: 0 0 1rem;
  }

  :deep(h2) {
    font-size: clamp(1.35rem, 2.5vw, 1.65rem);
    font-weight: 700;
    line-height: 1.25;
    margin: 2.5rem 0 0.85rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--vaem-border);
  }

  :deep(h3) {
    font-size: 1.15rem;
    font-weight: 600;
    margin: 1.75rem 0 0.65rem;
  }

  :deep(p) {
    color: var(--vaem-text-muted);
    font-size: 1.02rem;
    line-height: 1.75;
  }

  :deep(h1 + p) {
    font-size: 1.15rem;
    color: #d6d0e8;
    margin-bottom: 2rem;
  }

  :deep(ul),
  :deep(ol) {
    color: var(--vaem-text-muted);
    padding-left: 1.35rem;
    margin-bottom: 1.25rem;

    li {
      margin-bottom: 0.45rem;
    }
  }
}
</style>
