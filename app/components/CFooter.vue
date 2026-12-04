<script setup lang="ts">
const currentYear = new Date().getFullYear()

const { data: footer } = await useAsyncData('footer', async () => {
  return queryCollection('docs').path('/.footer')
    .first()
})
</script>

<template>
  <footer
    class="site-footer"
    itemscope
    itemtype="https://schema.org/Corporation"
  >
    <v-container>
      <v-row class="footer-main">
        <v-col
          cols="12"
          md="5"
          class="mb-6 mb-md-0"
        >
          <nuxt-link
            to="/"
            class="footer-brand"
            aria-label="VAEM Home"
          >
            <c-logo
              :color-scheme="1"
              text-color="#f4f2fa"
              width="8.5rem"
            />
          </nuxt-link>
          <div class="footer-tagline">
            <content-renderer
              v-if="footer"
              :value="footer"
            />
          </div>
        </v-col>

        <v-col
          cols="6"
          sm="4"
          md="3"
        >
          <h2 class="footer-heading">
            Resources
          </h2>
          <ul class="footer-links">
            <li>
              <nuxt-link to="/">
                Home
              </nuxt-link>
            </li>
            <li>
              <nuxt-link to="/quickstart">
                Quickstart
              </nuxt-link>
            </li>
            <li>
              <nuxt-link to="/contact">
                Contact
              </nuxt-link>
            </li>
          </ul>
        </v-col>

        <v-col
          cols="6"
          sm="8"
          md="4"
        >
          <h2 class="footer-heading">
            Connect
          </h2>
          <ul class="footer-links">
            <li>
              <a
                href="mailto:info@vaem.org"
                class="footer-icon-link"
              >
                <v-icon
                  icon="$mdiEmailOutline"
                  size="18"
                />
                <span itemprop="email">info@vaem.org</span>
              </a>
            </li>
            <li>
              <a
                href="https://github.com/vaem-org"
                target="_blank"
                rel="noopener noreferrer"
                itemprop="sameAs"
                class="footer-icon-link"
              >
                <v-icon
                  icon="$mdiGithub"
                  size="18"
                />
                <span>github.com/vaem-org</span>
              </a>
            </li>
          </ul>
        </v-col>
      </v-row>

      <div class="footer-bottom">
        <p class="copyright">
          &copy; {{ currentYear }} VAEM. Open source video streaming.
        </p>

        <v-btn
          icon
          variant="text"
          size="small"
          target="_blank"
          rel="noopener noreferrer"
          href="https://github.com/vaem-org"
          aria-label="VAEM GitHub Organization"
          class="footer-social-btn"
        >
          <v-icon
            icon="$mdiGithub"
            size="20"
          />
        </v-btn>
      </div>
    </v-container>
  </footer>
</template>

<style scoped lang="scss">
.site-footer {
  position: relative;
  background: #090614;
  border-top: 1px solid var(--vaem-border);
  color: var(--vaem-text);
  padding: 4rem 0 2rem;
  margin-top: 5rem;
}

.footer-main {
  padding-bottom: 2.5rem;
}

.footer-brand {
  display: inline-block;
  margin-bottom: 1rem;
  text-decoration: none;
}

.footer-tagline {
  color: var(--vaem-text-muted);
  font-size: 0.95rem;
  max-width: 34ch;

  :deep(p) {
    margin: 0;
  }
}

.footer-heading {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--vaem-text);
  margin-bottom: 1rem;
}

.footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;

  a {
    color: var(--vaem-text-muted);
    text-decoration: none;
    font-size: 0.94rem;
    transition: color 0.2s ease;

    &:hover {
      color: var(--vaem-text);
    }
  }
}

.footer-icon-link {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--vaem-border);
}

.copyright {
  margin: 0;
  font-size: 0.875rem;
  color: var(--vaem-text-muted);
}

.footer-social-btn {
  color: var(--vaem-text-muted);

  &:hover {
    color: var(--vaem-text);
  }
}
</style>
