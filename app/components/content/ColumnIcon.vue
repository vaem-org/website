<script setup lang="ts">
defineProps({
  icon: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <v-col
    cols="12"
    md="4"
    class="d-flex"
  >
    <article class="feature-card">
      <div class="icon-badge">
        <v-icon
          size="24"
          :icon="icon"
        />
      </div>
      <div class="feature-body">
        <slot />
      </div>
    </article>
  </v-col>
</template>

<style scoped lang="scss">
.feature-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: 1.85rem;
  border-radius: var(--vaem-radius-md);
  background: var(--vaem-surface);
  border: 1px solid var(--vaem-border);
  transition: transform 0.22s ease, border-color 0.22s ease, background-color 0.22s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: var(--vaem-border-hover);
    background: var(--vaem-surface-elevated);
  }
}

.icon-badge {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(255, 90, 205, 0.22) 0%, rgba(251, 218, 97, 0.16) 100%);
  border: 1px solid rgba(255, 90, 205, 0.3);
  color: #ffb8e8;
  flex-shrink: 0;
}

.feature-body {
  :deep(h2),
  :deep(h3) {
    font-size: 1.2rem;
    font-weight: 700;
    margin: 0 0 0.65rem;
    color: var(--vaem-text);
  }

  :deep(p) {
    font-size: 0.96rem;
    line-height: 1.65;
    color: var(--vaem-text-muted);
    margin: 0;
  }
}
</style>
