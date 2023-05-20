<template>
  <transition-group
    class="pointer-events-none absolute bottom-4 z-40 w-full space-y-2 text-center"
    enter-active-class="duration-200"
    leave-active-class="absolute duration-200 -z-10"
    enter-class="translate-y-4 opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-4 opacity-0"
    move-class="duration-200"
  >
    <div
      v-for="toast in toasts"
      :key="toast.index"
      class="flex w-full justify-center"
    >
      <div
        class="pointer-events-auto w-fit rounded bg-black px-2 py-1.5 text-white"
      >
        {{ toast.msg }}
        <span
          v-if="toast.undo"
          class="ml-4 cursor-pointer uppercase tracking-wide text-gray-500 hover:text-white"
          @click="undo(toast.index)"
        >
          Undo
        </span>
      </div>
    </div>
  </transition-group>
</template>

<script>
export default {
  computed: {
    toasts() {
      return this.$store.getters['toasts/visible'];
    },
  },
  methods: {
    undo(index) {
      this.$store.dispatch('toasts/undo', index);
    },
  },
};
</script>
