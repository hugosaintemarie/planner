<template>
  <nav v-click-outside="close">
    <ul class="flex">
      <li
        v-for="(item, title, index) in nav"
        :key="title"
        class="relative cursor-pointer select-none p-4 hover:bg-gray-700"
        :class="[
          title === openNav ? 'bg-gray-700' : '',
          index === 0 ? 'font-bold' : '',
        ]"
        @click="open(title)"
        @mouseenter="enter(title)"
      >
        {{ title }}

        <div
          class="absolute left-0 top-full cursor-default rounded-b-md border border-gray-700 bg-gray-800 font-normal shadow-lg"
          :class="title === openNav ? 'block' : 'hidden'"
        >
          <ul
            v-for="(list, l) in item.entries"
            :key="l"
            :class="
              l !== item.entries.length - 1 ? 'border-b border-gray-700' : ''
            "
          >
            <li
              v-for="(entry, e) in list"
              :key="e"
              class="group relative flex items-center whitespace-nowrap border-gray-700 px-4 py-2"
              :class="[
                entry.disabled
                  ? 'text-gray-500'
                  : 'cursor-pointer text-white hover:bg-gray-700',
                entry.entries && !entry.disabled ? 'submenu' : '',
              ]"
              @click="entry.onclick ? entry.onclick() : null"
              @mouseenter="addTrap"
              @mousemove="moveTrap"
              @mouseleave="removeTrap"
            >
              <i v-if="entry.checked" class="fas fa-check absolute left-2"></i>
              <span class="ml-4 mr-12">
                {{ entry.title }}
              </span>
              <i
                v-if="entry.entries"
                class="fas fa-chevron-right ml-auto -mr-1 text-xs"
              ></i>
              <span
                v-if="entry.shortcut"
                class="ml-auto -mr-1 text-xs"
                :class="entry.disabled ? 'text-gray-500' : 'text-gray-400'"
              >
                {{ entry.shortcut }}
              </span>
              <svg
                v-if="entry.entries"
                class="pointer-events-none absolute top-0 left-0 z-50 w-full"
              ></svg>
              <ul
                v-if="entry.entries && !entry.disabled"
                class="absolute top-0 left-full hidden rounded-md rounded-tl-none border border-gray-700 bg-gray-800 group-hover:block"
              >
                <li
                  v-for="(subentry, j) in entry.entries"
                  :key="j"
                  class="relative flex items-center whitespace-nowrap border-gray-700 px-4 py-2"
                  :class="[
                    subentry.disabled
                      ? 'text-gray-500'
                      : 'text-white hover:bg-gray-700',
                    j === entry.entries.length - 1 ? 'rounded-b' : '',
                    j === 0 ? 'rounded-tr' : '',
                  ]"
                  @click="entry.onchildclick ? entry.onchildclick(j) : null"
                >
                  <span class="mr-12">
                    {{ subentry.title }}
                  </span>
                  <i
                    v-show="subentry.checked"
                    class="fas fa-check absolute right-3 text-sm"
                  ></i>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </li>
    </ul>
  </nav>
</template>

<script>
// import vClickOutside from 'v-click-outside';
import { calendarStore } from '@/stores/calendars';
import { viewStore } from '@/stores/views';

const store = calendarStore();
const views = viewStore();

export default {
  // directives: {
  //   clickOutside: vClickOutside.directive,
  // },
  data() {
    return {
      openNav: null,
      nav: {
        Planner: {
          entries: [
            [{ title: 'About Planner', disabled: true }],
            [{ title: 'Preferences', disabled: true }],
          ],
        },
        File: {
          entries: [
            [
              { title: 'New project', disabled: true },
              {
                title: 'Change project',
                entries: [
                  {
                    title: 'No other project',
                    disabled: true,
                  },
                ],
              },
              { title: 'Open…', disabled: true },
              { title: 'Save as .planner…', disabled: true },
            ],
            [{ title: 'Project settings…', disabled: true }],
            [{ title: 'Delete project', disabled: true }],
          ],
        },
        Edit: {
          entries: [
            [
              { title: 'Undo', disabled: true, shortcut: '⌘Z' },
              { title: 'Redo', disabled: true, shortcut: '⇧⌘Z' },
            ],
            [
              { title: 'Cut', disabled: true, shortcut: '⌘X' },
              { title: 'Copy', disabled: true, shortcut: '⌘C' },
              { title: 'Paste', disabled: true, shortcut: '⌘V' },
            ],
            [
              {
                title: 'Select all',
                disabled: true,
                shortcut: '⌘A',
              },
            ],
            [
              {
                title: 'Edit all calendars at once',
                disabled: true,
              },
            ],
          ],
        },
        View: {
          entries: [
            [
              {
                title: 'Week view',
                checked: views.selected === 'week',
                shortcut: 'W',
                onclick: () => {
                  store.dispatch('views/select', 'week');
                },
              },
              {
                title: 'Full view',
                checked: views.selected === 'full',
                shortcut: 'F',
                onclick: () => {
                  store.dispatch('views/select', 'full');
                },
              },
              {
                title: 'Linear view',
                checked: views.selected === 'linear',
                shortcut: 'L',
                onclick: () => {
                  store.dispatch('views/select', 'linear');
                },
              },
            ],
            [
              {
                title: 'Show/hide days',
                selectable: true,
                entries: views.days,
                onchildclick: (index) => {
                  store.dispatch('views/toggleDay', index);
                },
              },
              {
                title: 'Week starts on',
                disabled: true,
                entries: [
                  { title: 'Monday' },
                  { title: 'Tuesday' },
                  { title: 'Wednesday' },
                  { title: 'Thursday' },
                  { title: 'Friday' },
                  { title: 'Saturday' },
                  { title: 'Sunday' },
                ],
              },
            ],
          ],
        },
      },
    };
  },
  methods: {
    open(title) {
      this.openNav = title;
    },
    enter(title) {
      if (this.openNav) this.openNav = title;
    },
    addTrap(event) {
      // Create triangle safezone
      const li = event.target.closest('li');

      if (!li.classList.contains('submenu')) return;

      const svg = li.querySelector('svg');
      const width = li.offsetWidth;
      const height = li.querySelector('ul').offsetHeight;
      svg.style.height = height;

      const polygon = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'polygon'
      );

      polygon.classList.add('pointer-events-auto', 'opacity-0');
      svg.append(polygon);

      polygon.setAttribute(
        'points',
        `${event.clientX - li.getBoundingClientRect().left},${
          event.clientY - li.getBoundingClientRect().top
        } ${width},0 ${width},${height}`
      );
    },
    moveTrap(event) {
      // Update triangle safezone
      const li = event.target.closest('li');

      if (!li.classList.contains('submenu')) return;

      const width = li.offsetWidth;
      const height = li.querySelector('ul').offsetHeight;
      const svg = li.querySelector('svg');

      const polygon = svg.querySelector('polygon');

      setTimeout(() => {
        polygon.setAttribute(
          'points',
          `${event.clientX - li.getBoundingClientRect().left},${
            event.clientY - li.getBoundingClientRect().top
          } ${width},0 ${width},${height}`
        );
      }, 40);
    },
    removeTrap(event) {
      // Remove triangle safezone
      const li = event.target.closest('li');
      if (!li.classList.contains('submenu')) return;

      const polygon = li.querySelector('polygon');
      polygon.remove();
    },
    close() {
      this.openNav = null;
    },
  },
};
</script>

<style lang="scss" scoped>
nav {
  > ul {
    > li {
      > div {
        > ul:last-child {
          > li:last-child {
            @apply rounded-b;
          }
        }
      }
    }
  }
}
</style>
