<template>
  <aside
    class="sticky -left-60 w-60 flex-none overflow-hidden border-r border-gray-700 bg-gray-800"
  >
    <Container
      class="no-scrollbar h-full overflow-auto pb-6"
      lock-axis="y"
      behaviour="contain"
      @drop="onDrop"
    >
      <Draggable v-for="calendar in calendars" :key="calendar.id">
        <div
          class="flex h-44 items-center justify-center border-b border-gray-700"
        >
          <p>{{ calendar.title || '&nbsp;' }}</p>
        </div>
      </Draggable>
    </Container>
  </aside>
</template>

<script>
// eslint-disable-next-line import/no-absolute-path
import { applyDrag } from '/plugins/draggable-utils';

export default {
  computed: {
    calendars: {
      get() {
        return this.$store.state.calendars.list;
      },
      set(value) {
        this.$store.commit('calendars/update', value);
      },
    },
    selected() {
      return this.$store.state.calendars.selected;
    },
  },
  methods: {
    onDrop(dropResult) {
      this.calendars = applyDrag(this.calendars, dropResult);
    },
  },
};
</script>
