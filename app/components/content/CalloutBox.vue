<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    default: 'Note',
  },
  type: {
    type: String,
    default: 'info',
  },
})

const icon = computed(() => {
  return props.type === 'warning' ? '$mdiShieldAlertOutline' : '$mdiInformationOutline'
})
</script>

<template>
  <aside
    class="callout"
    :class="`callout--${type}`"
  >
    <div class="callout-header">
      <v-icon
        :icon="icon"
        size="19"
        class="callout-icon"
      />
      <span class="callout-title">{{ title }}</span>
    </div>
    <div class="callout-body">
      <slot />
    </div>
  </aside>
</template>

<style scoped lang="scss">
.callout {
  margin: 1.75rem 0;
  padding: 1.25rem 1.4rem;
  border-radius: var(--vaem-radius-sm);
  background: var(--vaem-surface);
  border: 1px solid var(--vaem-border);
  border-left-width: 3px;
}

.callout--info {
  border-left-color: var(--vaem-secondary);

  .callout-icon {
    color: var(--vaem-secondary);
  }
}

.callout--warning {
  border-left-color: var(--vaem-gold);
  background: rgba(251, 218, 97, 0.06);

  .callout-icon {
    color: var(--vaem-gold);
  }
}

.callout-header {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 0.55rem;
}

.callout-title {
  font-family: var(--vaem-font-display);
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--vaem-text);
}

.callout-body {
  :deep(p) {
    font-size: 0.95rem;
    margin-bottom: 0.65rem;

    &:last-child {
      margin-bottom: 0;
    }
  }
}
</style>
