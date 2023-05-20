<template>
  <div class="flex border-b border-gray-700 p-4">
    <div class="flex-1 select-none">
      <h1 class="font-semibold">Calendars</h1>
      <p class="text-xs text-gray-400">{{ count }} calendars, 2 hidden</p>
    </div>
    <div class="flex items-center">
      <i
        class="far fa-calendar-plus flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-gray-700 text-base text-gray-500 hover:bg-gray-700 hover:text-white"
        @click="add"
      ></i>
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    count() {
      return Object.keys(this.$store.state.calendars.list).length;
    },
    view() {
      return this.$store.state.views.selected;
    },
  },
  methods: {
    add() {
      this.$store.dispatch('calendars/add');
    },
  },
};
</script>
