<template>
  <div
    class="relative flex w-full pb-4 after:absolute after:left-0 after:top-full after:z-10 after:h-px after:w-full after:bg-gray-700"
  >
    <div
      v-for="weekday in weekdaysShown"
      :key="weekday.title"
      v-click-outside="
        () => {
          close(weekday);
        }
      "
      class="group relative flex-1 cursor-pointer py-1 pl-4 text-center text-xs text-gray-400 transition duration-75 hover:text-white"
      :class="weekday.open ? '!text-white' : ''"
      @click="onclick(weekday)"
    >
      <span>{{ weekday.title }}</span>
      <i
        class="fas fa-chevron-down ml-1 align-baseline opacity-0 transition duration-75 group-hover:opacity-100"
        style="font-size: 10px"
      ></i>
      <transition
        enter-active-class="duration-100 ease-out"
        enter-class="scale-90 opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="duration-100 ease-in"
        leave-class="opacity-100"
        leave-to-class="scale-90 opacity-0"
      >
        <div
          v-show="weekday.open"
          class="absolute top-full left-1/2 z-50 mt-1 origin-top -translate-x-1/2 rounded-md border border-gray-700 bg-gray-800 p-1 text-gray-400 shadow"
          @click="hide(weekday)"
        >
          <ul>
            <li
              class="flex items-center gap-2 whitespace-nowrap rounded p-2 hover:bg-gray-700 hover:text-white"
            >
              <i class="fas fa-eye-slash"></i>
              Hide column
            </li>
          </ul>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
// import vClickOutside from 'v-click-outside';

export default {
  // directives: {
  //   clickOutside: vClickOutside.directive,
  // },
  data() {
    return {
      weekdays: [
        { title: 'Mon', open: false },
        { title: 'Tue', open: false },
        { title: 'Wed', open: false },
        { title: 'Thu', open: false },
        { title: 'Fri', open: false },
        { title: 'Sat', open: false },
        { title: 'Sun', open: false },
      ],
    };
  },
  computed: {
    weekdaysShown() {
      const shown = this.$store.getters['views/days'];
      return this.weekdays.filter((_d, i) => shown[i].checked);
    },
  },
  methods: {
    onclick(weekday) {
      weekday.open = !weekday.open;
    },
    close(weekday) {
      weekday.open = false;
    },
    hide(weekday) {
      this.$store.dispatch('views/hideDay', this.weekdays.indexOf(weekday));
    },
  },
};
</script>
