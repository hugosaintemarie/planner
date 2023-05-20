<template>
  <div class="p-4 pb-2 pr-2">
    <h1 class="font-semibold">Categories</h1>

    <Container
      class="mt-3"
      lock-axis="y"
      behaviour="contain"
      drag-handle-selector=".handle"
      @drag-start="dragging = true"
      @drop="onDrop"
    >
      <Draggable v-for="category in categories" :key="category.id">
        <div
          class="group flex items-center gap-2 py-1"
          :class="dragging ? 'dragging' : ''"
        >
          <div
            class="flex-1 rounded px-3 py-2"
            :style="`background-color: ${category.bgColor}`"
            @click="onClick(category)"
          >
            <span
              class="whitespace-pre font-semibold"
              :data-id="category.id"
              :style="`color: ${category.textColor}`"
              @keyup="rename"
              >{{ category.title || '&nbsp;' }}</span
            >
          </div>
          <div
            class="handle relative cursor-grab rounded p-1.5 text-gray-400 opacity-0 hover:bg-gray-700 hover:text-gray-50 group-hover:opacity-100 group-active:cursor-grabbing"
            data-tooltip="<p class='text-xs leading-normal text-gray-400'><strong class='text-gray-200'>Click</strong> to open menu<br><strong class='text-gray-200'>Drag</strong> to reorder</p>"
            data-tooltip-side="left"
            @mouseenter="$nuxt.$emit('show-tooltip', $event)"
            @mouseleave="$nuxt.$emit('hide-tooltip', $event)"
            @click="onMenuClick(category.id)"
          >
            <span
              class="pointer-events-none relative text-base font-black tracking-tight"
              >⋮⋮</span
            >
          </div>
        </div>
      </Draggable>
    </Container>

    <div
      class="mt-2 flex cursor-pointer items-center gap-2 py-2 text-gray-400 hover:text-white"
      @click="addCategory"
    >
      <i class="fas fa-plus fa-xs"></i>
      Add new category
    </div>
  </div>
</template>

<script>
// eslint-disable-next-line import/no-absolute-path
import { applyDrag } from '/plugins/draggable-utils';

export default {
  data() {
    return {
      dragging: false,
    };
  },
  computed: {
    categories: {
      get() {
        return this.$store.getters['categories/all'];
      },
      set(value) {
        this.$store.commit('categories/update', value);
      },
    },
  },
  methods: {
    onClick(category) {
      this.$store.dispatch('events/add', {
        category,
        fullDay: this.$store.getters['views/current'] === 'full',
      });
    },
    onMenuClick(id) {
      console.log(id);
    },
    rename(event) {
      // const title = event.target.innerHTML;
      // const id = parseInt(event.target.dataset.id);
      // this.$store.commit('categories/rename', { id, title });
    },
    addCategory() {
      this.$store.dispatch('categories/add');
    },
    onDrop(dropResult) {
      this.dragging = false;
      this.categories = applyDrag(this.categories, dropResult);
    },
  },
};
</script>

<style lang="scss" scoped>
.dragging .handle {
  opacity: 0;
}
.dndrop-ghost .handle {
  @apply bg-gray-700 text-gray-50 opacity-100;
}
</style>
