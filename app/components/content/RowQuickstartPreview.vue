<script setup lang="ts">
const snippet = `git clone https://github.com/vaem-org/vaem.git
cd vaem
cp .env.example .env
docker compose up -d`

const copied = ref(false)
let copyTimer

async function copyCommands() {
  if (!navigator?.clipboard) return
  try {
    await navigator.clipboard.writeText(snippet)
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
  <section class="quickstart-preview">
    <v-container>
      <div class="preview-shell">
        <v-row align="center">
          <v-col
            cols="12"
            lg="5"
            class="mb-6 mb-lg-0"
          >
            <p class="preview-eyebrow">
              15-Second Setup
            </p>
            <h2 class="preview-title">
              From clone to live streaming in four commands
            </h2>
            <p class="preview-copy">
              Spin up a self-hosted VAEM asset manager locally with Docker Compose, then connect Amazon S3, CloudFront, or BunnyCDN when you're ready for production.
            </p>

            <ul class="preview-list">
              <li>
                <v-icon
                  icon="$mdiCheck"
                  size="18"
                  class="check-icon"
                />
                <span>Zero vendor lock-in &amp; open source</span>
              </li>
              <li>
                <v-icon
                  icon="$mdiCheck"
                  size="18"
                  class="check-icon"
                />
                <span>Built-in admin dashboard at <code>/admin/</code></span>
              </li>
              <li>
                <v-icon
                  icon="$mdiCheck"
                  size="18"
                  class="check-icon"
                />
                <span>Pluggable storage, CDN &amp; Google Sign-In</span>
              </li>
            </ul>

            <v-btn
              to="/quickstart"
              variant="flat"
              rounded="pill"
              class="preview-cta"
            >
              Read full Quickstart
              <v-icon
                icon="$mdiArrowRight"
                size="17"
                class="ml-1"
              />
            </v-btn>
          </v-col>

          <v-col
            cols="12"
            lg="7"
          >
            <div class="terminal-window">
              <div class="terminal-header">
                <div
                  class="terminal-dots"
                  aria-hidden="true"
                >
                  <span class="dot dot-red" />
                  <span class="dot dot-yellow" />
                  <span class="dot dot-green" />
                </div>
                <span class="terminal-title">bash — vaem quickstart</span>
                <v-btn
                  variant="text"
                  size="x-small"
                  class="copy-btn"
                  :aria-label="copied ? 'Copied commands' : 'Copy commands'"
                  @click="copyCommands"
                >
                  <v-icon
                    :icon="copied ? '$mdiCheck' : '$mdiContentCopy'"
                    size="15"
                    class="mr-1"
                  />
                  {{ copied ? 'Copied' : 'Copy' }}
                </v-btn>
              </div>

              <pre class="terminal-body"><code><span class="cmd-comment"># Clone the repository</span>
<span class="cmd-prompt">$</span> git clone https://github.com/vaem-org/vaem.git
<span class="cmd-prompt">$</span> cd vaem

<span class="cmd-comment"># Configure environment &amp; launch</span>
<span class="cmd-prompt">$</span> cp .env.example .env
<span class="cmd-prompt">$</span> docker compose up -d

<span class="cmd-success">✔ VAEM running at http://localhost:8000/admin/</span></code></pre>
            </div>
          </v-col>
        </v-row>
      </div>
    </v-container>
  </section>
</template>

<style scoped lang="scss">
.quickstart-preview {
  padding: 2.5rem 0 2rem;
}

.preview-shell {
  padding: clamp(1.75rem, 4vw, 3rem);
  border-radius: var(--vaem-radius-lg);
  background:
    radial-gradient(circle at 85% 20%, rgba(8, 174, 234, 0.12), transparent 55%),
    radial-gradient(circle at 15% 85%, rgba(255, 90, 205, 0.1), transparent 55%),
    var(--vaem-surface);
  border: 1px solid var(--vaem-border);
}

.preview-eyebrow {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--vaem-secondary);
  margin: 0 0 0.5rem;
}

.preview-title {
  font-size: clamp(1.5rem, 2.8vw, 2rem);
  font-weight: 700;
  line-height: 1.2;
  margin: 0 0 1rem;
}

.preview-copy {
  color: var(--vaem-text-muted);
  font-size: 0.97rem;
  margin: 0 0 1.25rem;
}

.preview-list {
  list-style: none;
  padding: 0;
  margin: 0 0 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;

  li {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    font-size: 0.93rem;
    color: var(--vaem-text);
  }

  code {
    font-size: 0.85em;
    padding: 0.12rem 0.4rem;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.08);
    color: #9be8ff;
  }
}

.check-icon {
  color: var(--vaem-accent);
  flex-shrink: 0;
}

.preview-cta {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: var(--vaem-text) !important;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  padding-inline: 1.25rem;

  &:hover {
    background: rgba(255, 255, 255, 0.14);
  }
}

.terminal-window {
  border-radius: var(--vaem-radius-md);
  background: #0a0715;
  border: 1px solid rgba(255, 255, 255, 0.14);
  overflow: hidden;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.42);
}

.terminal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background: rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.terminal-dots {
  display: flex;
  gap: 0.4rem;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.dot-red {
  background: #ff5f56;
}

.dot-yellow {
  background: #ffbd2e;
}

.dot-green {
  background: #27c93f;
}

.terminal-title {
  font-family: var(--vaem-font-mono);
  font-size: 0.78rem;
  color: var(--vaem-text-muted);
}

.copy-btn {
  color: var(--vaem-text-muted);
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.78rem;

  &:hover {
    color: var(--vaem-text);
  }
}

.terminal-body {
  margin: 0;
  padding: 1.35rem 1.4rem;
  overflow-x: auto;
  font-size: 0.88rem;
  line-height: 1.75;
  color: #ede9f7;
}

.cmd-comment {
  color: #7d7599;
}

.cmd-prompt {
  color: #ff5acd;
  user-select: none;
  margin-right: 0.35rem;
}

.cmd-success {
  color: #2af598;
}
</style>
