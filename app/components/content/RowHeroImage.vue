<script setup lang="ts">
const props = defineProps({
  src: {
    type: String,
    default: '',
  },
  text: {
    type: String,
    default: '',
  },
  subtitle: {
    type: String,
    default: 'Encode your video files and stream globally to any device without restrictions.',
  },
  badge: {
    type: String,
    default: 'Open Source · Self-Hosted',
  },
})

const img = useImage()

const resized = computed(() => {
  return img(props.src, {
    width: 1920,
    height: 900,
    format: 'webp',
    fit: 'cover',
  })
})

const srcset = computed(() => {
  return img.getSizes(props.src, {
    sizes: 'xs:100vw sm:100vw md:100vw lg:100vw',
    modifiers: {
      width: 1920,
      height: 900,
      format: 'webp',
      fit: 'cover',
    },
  })
})
</script>

<template>
  <section class="hero">
    <img
      :src="resized"
      :srcset="srcset.srcset"
      :sizes="srcset.sizes"
      alt=""
      aria-hidden="true"
      fetchpriority="high"
      class="hero-bg"
    >
    <div
      class="hero-scrim"
      aria-hidden="true"
    />

    <v-container class="hero-inner">
      <div class="hero-content">
        <div
          v-if="badge"
          class="hero-badge"
        >
          <span
            class="hero-badge-dot"
            aria-hidden="true"
          />
          <span>{{ badge }}</span>
        </div>

        <h1
          v-if="text"
          class="hero-title"
        >
          {{ text }}
        </h1>

        <p
          v-if="subtitle"
          class="hero-subtitle"
        >
          {{ subtitle }}
        </p>

        <div class="hero-actions">
          <v-btn
            to="/quickstart"
            variant="flat"
            rounded="pill"
            size="large"
            class="hero-btn-primary"
          >
            Quickstart Guide
            <v-icon
              icon="$mdiArrowRight"
              size="18"
              class="ml-2"
            />
          </v-btn>

          <v-btn
            href="https://github.com/vaem-org/vaem"
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            rounded="pill"
            size="large"
            class="hero-btn-secondary"
          >
            <v-icon
              icon="$mdiGithub"
              size="19"
              class="mr-2"
            />
            View on GitHub
          </v-btn>
        </div>
      </div>
    </v-container>
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: clamp(480px, 72vh, 660px);
  overflow: hidden;
  border-bottom: 1px solid var(--vaem-border);
}

.hero-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transform: scale(1.02);
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(105deg, rgba(13, 10, 26, 0.94) 0%, rgba(13, 10, 26, 0.78) 52%, rgba(13, 10, 26, 0.42) 100%),
    linear-gradient(to top, #0d0a1a 0%, rgba(13, 10, 26, 0) 32%);
}

.hero-inner {
  position: relative;
  z-index: 1;
  padding-block: clamp(3.5rem, 8vw, 6rem);
}

.hero-content {
  max-width: 680px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.35rem 0.9rem;
  margin-bottom: 1.5rem;
  border-radius: 999px;
  background: rgba(22, 18, 41, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(8px);
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--vaem-text);
}

.hero-badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--vaem-accent);
  box-shadow: 0 0 10px rgba(42, 245, 152, 0.8);
}

.hero-title {
  font-size: clamp(2.25rem, 5vw, 3.85rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: #ffffff;
  margin: 0 0 1.25rem;
}

.hero-subtitle {
  font-size: clamp(1.05rem, 1.8vw, 1.25rem);
  line-height: 1.6;
  color: #d6d0e8;
  margin: 0 0 2rem;
  max-width: 54ch;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.hero-btn-primary {
  background: var(--vaem-gradient-warm);
  color: #120b1f !important;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: none;
  padding-inline: 1.5rem;
  transition: transform 0.2s ease, filter 0.2s ease;

  &:hover {
    filter: brightness(1.06);
    transform: translateY(-1px);
  }
}

.hero-btn-secondary {
  border-color: rgba(255, 255, 255, 0.28) !important;
  background: rgba(13, 10, 26, 0.55);
  backdrop-filter: blur(8px);
  color: #ffffff !important;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  padding-inline: 1.4rem;
  transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: rgba(255, 255, 255, 0.55) !important;
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-1px);
  }
}
</style>
