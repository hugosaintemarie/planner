<template>
  <div
    class="absolute inset-0 z-40 flex items-center justify-center"
    :class="isOpen ? '' : 'pointer-events-none'"
    @click="isOpen = false"
  >
    <div v-if="!state">
      <div
        v-show="isOpen"
        class="h-44 w-64 rounded-lg border border-gray-700 bg-gray-800 shadow-xl"
        @click.stop
        @keyup="onKeyup"
      >
        <input
          ref="search"
          v-model="search"
          type="text"
          placeholder="Search for commands…"
          class="w-full border-b border-gray-700 bg-transparent p-2 outline-none"
        />
        <div class="p-2">
          <div
            v-for="(command, i) in filteredCommands"
            :key="command.id"
            class="flex cursor-pointer items-center gap-2 rounded p-2 text-gray-400"
            :class="i === hovered ? 'bg-gray-700 text-gray-200' : ''"
            @mouseenter="hovered = i"
            @click="onClick(command)"
          >
            <i
              :class="command.icon"
              class="flex h-4 w-4 items-center justify-center"
            ></i>
            <span>{{ command.title }}</span>
          </div>
        </div>
      </div>
    </div>

    <PaletteAdd v-if="state === 'add'" @close="close" />
    <PaletteReplace v-if="state === 'replace'" @close="close" />
    <PaletteDelete v-if="state === 'delete'" @close="close" />
  </div>
</template>

<script>
export default {
  data() {
    return {
      isOpen: false,
      search: '',
      hovered: 0,
      state: null,
    };
  },
  computed: {
    selectionCount() {
      return this.$store.getters['selection/count'];
    },
    commands() {
      return [
        {
          id: 'add',
          title: `Add ${this.selectionCount} event${
            this.selectionCount > 1 ? 's' : ''
          }`,
          icon: 'fas fa-plus',
        },
        {
          id: 'replace',
          title: 'Replace events',
          icon: 'fas fa-exchange-alt',
          condition: this.selectionCount > 0,
        },
        {
          id: 'delete',
          title: 'Delete events',
          icon: 'far fa-trash-alt',
          condition: this.selectionCount > 0,
        },
      ];
    },
    filteredCommands() {
      return this.commands
        .filter((command) =>
          this.search
            ? command.title.toLowerCase().startsWith(this.search.toLowerCase())
            : true
        )
        .filter((command) =>
          command.condition !== undefined ? command.condition : true
        );
    },
  },
  mounted() {
    addEventListener('keydown', this.onKeydown);
  },
  methods: {
    toggle() {
      this.isOpen = !this.isOpen;
      if (this.isOpen) this.focus();
    },
    close() {
      this.isOpen = false;
      this.search = '';
      this.hovered = 0;
      this.state = null;
    },
    onKeydown(event) {
      if (this.state && event.key !== 'Escape') return;

      event.stopPropagation();

      if (event.key === 'Enter') {
        if (!this.isOpen) this.toggle();
        else this.onClick(this.filteredCommands[this.hovered]);
      } else if (event.key === 'Escape') {
        if (this.state && !event.metaKey) {
          this.state = null;
          this.focus();
        } else {
          this.close();
        }
      } else if (['ArrowUp', 'ArrowDown'].includes(event.key)) {
        const shown = this.filteredCommands.length;

        if (event.key === 'ArrowDown')
          this.hovered = (this.hovered + 1) % shown;
        else if (event.key === 'ArrowUp')
          this.hovered = (this.hovered - 1 + shown) % shown;
      } else if (String.fromCharCode(event.keyCode).match(/\w|\s/g)) {
        this.hovered = 0;
      }
    },
    onKeyup(event) {
      event.stopPropagation();
    },
    onClick(command) {
      this.state = command.id;
    },
    focus() {
      this.$nextTick(() => this.$refs.search.focus());
    },
  },
};
</script>
