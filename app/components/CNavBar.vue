<script lang="ts" setup>
const route = useRoute()

const { data: navigation } = await useAsyncData('main-nav', () => {
  return queryCollectionNavigation('docs')
    .where('stem', 'NOT LIKE', '.%')
    .order('stem', 'ASC')
})
</script>

<template>
  <header class="site-header">
    <v-container class="py-0">
      <nav
        class="nav-bar"
        aria-label="Primary"
      >
        <nuxt-link
          to="/"
          class="brand-link"
          aria-label="VAEM Home"
        >
          <c-logo text-color="#f4f2fa" />
        </nuxt-link>

        <div class="nav-right">
          <ul class="nav-links">
            <li
              v-for="link of navigation"
              :key="link.path"
            >
              <nuxt-link
                :to="link.path"
                class="nav-link"
                :class="{ 'is-active': route.path === link.path }"
              >
                {{ link.title }}
              </nuxt-link>
            </li>
          </ul>

          <div class="nav-actions">
            <v-btn
              icon
              variant="text"
              size="small"
              href="https://github.com/vaem-org"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="VAEM on GitHub"
              class="github-btn"
            >
              <v-icon
                icon="$mdiGithub"
                size="20"
              />
            </v-btn>

            <v-btn
              to="/quickstart"
              variant="flat"
              rounded="pill"
              size="small"
              class="cta-btn d-none d-sm-inline-flex"
            >
              Get Started
              <v-icon
                icon="$mdiArrowRight"
                size="16"
                class="ml-1"
              />
            </v-btn>
          </div>
        </div>
      </nav>
    </v-container>
  </header>
</template>

<style scoped lang="scss">
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(13, 10, 26, 0.78);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--vaem-border);
}

.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 68px;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  flex-shrink: 0;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.9;
  }
}

.c-logo {
  width: 6.5rem;

  @media (min-width: 600px) {
    width: 7.75rem;
  }
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 0.75rem;

  @media (min-width: 600px) {
    gap: 1.5rem;
  }
}

.nav-links {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin: 0;
  padding: 0;

  @media (min-width: 600px) {
    gap: 0.5rem;
  }
}

.nav-link {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  text-decoration: none;
  color: var(--vaem-text-muted);
  font-size: 0.925rem;
  font-weight: 500;
  transition: color 0.2s ease, background-color 0.2s ease;

  &:hover {
    color: var(--vaem-text);
    background: rgba(255, 255, 255, 0.06);
  }

  &.is-active {
    color: var(--vaem-text);
    background: rgba(224, 72, 184, 0.14);
  }
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.github-btn {
  color: var(--vaem-text-muted);

  &:hover {
    color: var(--vaem-text);
  }
}

.cta-btn {
  background: var(--vaem-gradient-warm);
  color: #120b1f !important;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  padding-inline: 1rem;
  transition: transform 0.2s ease, filter 0.2s ease;

  &:hover {
    filter: brightness(1.06);
    transform: translateY(-1px);
  }
}
</style>
