import { defineStore } from "pinia";

defineStore("main", () => {
  return {
    count: 0,
    increment() {
      this.count++;
    },
  };
});