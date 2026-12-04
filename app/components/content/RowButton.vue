<script setup lang="ts">
defineProps({
  to: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="text-center">
    <v-btn
      :to="to"
      variant="flat"
      rounded="pill"
      size="large"
      class="vaem-cta-button"
    >
      {{ text }}
      <v-icon
        icon="$mdiArrowRight"
        size="18"
        class="ml-2"
      />
    </v-btn>
  </div>
</template>

<style scoped lang="scss">
.vaem-cta-button {
  background: var(--vaem-gradient-warm);
  color: #120b1f !important;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: none;
  padding-inline: 1.6rem;
  transition: transform 0.2s ease, filter 0.2s ease;

  &:hover {
    filter: brightness(1.06);
    transform: translateY(-1px);
  }
}
</style>
