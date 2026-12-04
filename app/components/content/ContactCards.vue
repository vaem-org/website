<template>
  <v-row class="mt-4">
    <v-col
      cols="12"
      sm="6"
      class="d-flex"
    >
      <a
        href="mailto:info@vaem.org"
        class="contact-card"
      >
        <div class="contact-icon contact-icon--warm">
          <v-icon
            icon="$mdiEmailOutline"
            size="24"
          />
        </div>
        <div>
          <h2 class="contact-card-title">Email</h2>
          <p class="contact-card-desc">
            Direct inquiries, partnerships, or support questions.
          </p>
          <span class="contact-card-action">
            info@vaem.org
            <v-icon
              icon="$mdiArrowRight"
              size="16"
            />
          </span>
        </div>
      </a>
    </v-col>

    <v-col
      cols="12"
      sm="6"
      class="d-flex"
    >
      <a
        href="https://github.com/vaem-org/vaem/issues"
        target="_blank"
        rel="noopener noreferrer"
        class="contact-card"
      >
        <div class="contact-icon contact-icon--cool">
          <v-icon
            icon="$mdiGithub"
            size="24"
          />
        </div>
        <div>
          <h2 class="contact-card-title">GitHub Issues</h2>
          <p class="contact-card-desc">
            Report bugs, request features, or contribute to VAEM.
          </p>
          <span class="contact-card-action">
            github.com/vaem-org/vaem
            <v-icon
              icon="$mdiOpenInNew"
              size="15"
            />
          </span>
        </div>
      </a>
    </v-col>
  </v-row>
</template>

<style scoped lang="scss">
.contact-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: 1.75rem;
  border-radius: var(--vaem-radius-md);
  background: var(--vaem-surface);
  border: 1px solid var(--vaem-border);
  text-decoration: none;
  color: inherit;
  transition: transform 0.22s ease, border-color 0.22s ease, background-color 0.22s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: var(--vaem-border-hover);
    background: var(--vaem-surface-elevated);

    .contact-card-action {
      color: #ffffff;
    }
  }
}

.contact-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.contact-icon--warm {
  background: linear-gradient(135deg, rgba(255, 90, 205, 0.22) 0%, rgba(251, 218, 97, 0.16) 100%);
  border: 1px solid rgba(255, 90, 205, 0.3);
  color: #ffb8e8;
}

.contact-icon--cool {
  background: linear-gradient(135deg, rgba(42, 245, 152, 0.2) 0%, rgba(8, 174, 234, 0.18) 100%);
  border: 1px solid rgba(8, 174, 234, 0.32);
  color: #8eeeff;
}

.contact-card-title {
  font-size: 1.2rem !important;
  font-weight: 700 !important;
  margin: 0 0 0.4rem !important;
  padding: 0 !important;
  border: none !important;
  color: var(--vaem-text);
}

.contact-card-desc {
  font-size: 0.94rem !important;
  color: var(--vaem-text-muted);
  margin: 0 0 1rem !important;
}

.contact-card-action {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.92rem;
  font-weight: 600;
  color: #5cd6ff;
  transition: color 0.2s ease;
}
</style>
