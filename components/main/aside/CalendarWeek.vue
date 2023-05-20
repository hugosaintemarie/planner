<template>
  <div
    class="m-4 flex cursor-pointer flex-col items-center rounded-md"
    :class="selected === calendar.id ? 'text-white' : ' text-gray-400'"
  >
    <div
      class="mb-3 w-full overflow-hidden rounded-lg border-2 bg-gray-800"
      :class="selected === calendar.id ? 'border-gray-100' : 'border-gray-700'"
    >
      <div
        v-for="(week, w) in weeks"
        :key="w"
        class="flex"
        :class="w === 0 ? '' : 'border-t border-gray-700'"
      >
        <div
          v-for="(day, d) in days(week)"
          :key="d"
          class="relative h-5 flex-1"
          :class="d === 0 ? '' : 'border-l border-gray-700'"
        >
          <div
            v-if="isSelected(day)"
            :class="selectionClasses(day, calendar.id)"
            style="height: calc(100% + 2px); width: calc(100% + 2px)"
          ></div>
          <div
            v-if="eventsThatDay(day, calendar)"
            class="flex h-full flex-wrap items-center justify-center"
          >
            <div
              v-for="event in eventsThatDay(day, calendar)"
              :key="event.id"
              class="m-px h-1.5 w-1.5 flex-none rounded-full"
              :style="`background-color: ${event.color()}`"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <span class="whitespace-pre">{{ calendar.title || '&nbsp;' }}</span>
  </div>
</template>

<script>
export default {
  props: {
    calendar: {
      type: Object,
      required: true,
    },
    selected: {
      type: Number,
      required: true,
    },
    days: {
      type: Function,
      required: true,
    },
    weeks: {
      type: Array,
      required: true,
    },
    isSelected: {
      type: Function,
      required: true,
    },
    selectionClasses: {
      type: Function,
      required: true,
    },
    eventsThatDay: {
      type: Function,
      required: true,
    },
  },
};
</script>
