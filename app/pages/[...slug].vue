<script setup lang="ts">
const route = useRoute()
const { data: doc } = await useAsyncData(`doc-${route.path}`, async () => {
  return queryCollection('docs').path(route.path).first()
})

useSeoMeta({
  title: doc.value?.title,
  description: doc.value?.description,
})
</script>

<template>
  <div class="page">
    <c-nav-bar />

    <main class="content">
      <row-hero-image
        v-if="doc?.hero"
        v-bind="doc.hero"
      />

      <content-renderer
        v-if="doc"
        :value="doc"
      />

      <v-container
        v-else
        class="not-found"
      >
        <p class="not-found-code">
          404
        </p>
        <h1>Page not found</h1>
        <p class="not-found-text">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <v-btn
          to="/"
          variant="flat"
          rounded="pill"
          class="not-found-btn"
        >
          Back to Home
          <v-icon
            icon="$mdiArrowRight"
            size="17"
            class="ml-1"
          />
        </v-btn>
      </v-container>
    </main>

    <c-footer />
  </div>
</template>

<style scoped lang="scss">
.page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--vaem-bg);
}

.content {
  flex-grow: 1;

  :deep(p) {
    margin-bottom: 1.15em;
    &:last-child {
      margin-bottom: 0;
    }
  }

  :deep(a:not(.v-btn):not(.contact-card)) {
    color: #5cd6ff;
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-color: rgba(92, 214, 255, 0.45);
    transition: color 0.2s ease, text-decoration-color 0.2s ease;

    &:hover {
      color: #9be8ff;
      text-decoration-color: #9be8ff;
    }
  }

  :deep(:not(pre) > code) {
    font-size: 0.88em;
    padding: 0.15em 0.45em;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #f6b2e4;
  }
}

.not-found {
  padding-block: 6rem;
  text-align: center;
  max-width: 520px;
}

.not-found-code {
  font-family: var(--vaem-font-mono);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--vaem-primary);
  margin-bottom: 0.5rem;
}

.not-found-text {
  color: var(--vaem-text-muted);
  margin: 0.75rem 0 2rem;
}

.not-found-btn {
  background: var(--vaem-gradient-warm);
  color: #120b1f !important;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: none;
  padding-inline: 1.5rem;
}
</style>
