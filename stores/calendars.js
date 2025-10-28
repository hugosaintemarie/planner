import { defineStore } from 'pinia';

export const calendarStore = defineStore('calendar', {
  state: () => ({
    list: [],
    selected: null,
  }),

  // export const mutations = {
  //   add(state) {
  //     const id = state.list.length;
  //     state.list.push(new Calendar(id));
  //   },
  //   delete(state, id) {
  //     const index = state.list.findIndex((item) => item.id === id);
  //     state.list.splice(index, 1);
  //   },
  //   update(state, value) {
  //     state.list = value;
  //   },
  //   select(state, id) {
  //     state.selected = id;
  //   },
  //   rename(state, props) {
  //     const category = state.list.find((item) => item.id === props.id);
  //     category.title = props.title;
  //   },
  // };

  actions: {
    add({ commit }) {
      commit('add');
    },
    delete({ commit }, id) {
      commit('delete', id);
    },
    update({ commit }, value) {
      commit('update', value);
    },
    select({ commit }, id) {
      commit('select', id);
    },
    rename({ state, commit }, title) {
      commit('rename', { id: state.selected, title });
    },
  },

  getters: {
    all(state) {
      return state.list;
    },
    selected(state) {
      return state.list.find((d) => d.id === state.selected);
    },
  },
});

// class Calendar {
//   constructor(id) {
//     this.id = id;
//     this.title = `Calendar ${id}`;
//   }
// }
