<script setup lang="ts">
const props = defineProps({
  code: {
    type: String,
    default: '',
  },
  language: {
    type: String,
    default: null,
  },
  filename: {
    type: String,
    default: null,
  },
  highlights: {
    type: Array,
    default: () => [],
  },
  meta: {
    type: String,
    default: null,
  },
  class: {
    type: String,
    default: null,
  },
})

const copied = ref(false)
let copyTimer

async function copyCode() {
  if (!navigator?.clipboard || !props.code) return
  try {
    await navigator.clipboard.writeText(props.code.trimEnd())
    copied.value = true
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 2000)
  }
  catch {
    // Clipboard access may be blocked in restricted contexts
  }
}

onBeforeUnmount(() => {
  clearTimeout(copyTimer)
})
</script>

<template>
  <div class="code-frame">
    <div class="code-header">
      <div class="code-meta">
        <v-icon
          icon="$mdiConsole"
          size="15"
          class="code-icon"
        />
        <span class="code-lang">{{ filename || language || 'code' }}</span>
      </div>

      <v-btn
        v-if="code"
        variant="text"
        size="x-small"
        class="copy-btn"
        :aria-label="copied ? 'Copied code' : 'Copy code'"
        @click="copyCode"
      >
        <v-icon
          :icon="copied ? '$mdiCheck' : '$mdiContentCopy'"
          size="14"
          class="mr-1"
        />
        {{ copied ? 'Copied' : 'Copy' }}
      </v-btn>
    </div>

    <pre :class="['code-pre', props.class]"><slot /></pre>
  </div>
</template>

<style scoped lang="scss">
.code-frame {
  margin: 1.5rem 0;
  border-radius: var(--vaem-radius-md);
  background: #0a0715;
  border: 1px solid rgba(255, 255, 255, 0.12);
  overflow: hidden;
}

.code-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.55rem 0.95rem;
  background: rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.code-meta {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.code-icon {
  color: var(--vaem-secondary);
}

.code-lang {
  font-family: var(--vaem-font-mono);
  font-size: 0.76rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--vaem-text-muted);
}

.copy-btn {
  color: var(--vaem-text-muted);
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.76rem;

  &:hover {
    color: var(--vaem-text);
  }
}

.code-pre {
  margin: 0 !important;
  padding: 1.15rem 1.25rem;
  overflow-x: auto;
  font-size: 0.9rem;
  line-height: 1.7;
  background: transparent !important;

  :deep(code) {
    background: transparent !important;
    border: none !important;
    padding: 0 !important;
    font-size: inherit;
  }
}
</style>
