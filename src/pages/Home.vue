<script setup lang="ts">
import { ref } from "vue";
import { invoke } from "@tauri-apps/api/core";

const greetMsg = ref("");
const name = ref("");

async function greet() {
  // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
  greetMsg.value = await invoke("greet", { name: name.value });
}
</script>

<template>
  <main class="w-full h-full justify-center items-center flex flex-col gap-8">
    <h1>Welcome to Tauri + Vue + Shadcn</h1>

    <div class="flex flex-row gap-4">
      <a href="https://vite.dev" target="_blank">
        <img src="/vite.svg" class="size-32" alt="Vite logo" />
      </a>
      <a href="https://tauri.app" target="_blank">
        <img src="/tauri.svg" class="size-32" alt="Tauri logo" />
      </a>
      <a href="https://vuejs.org/" target="_blank">
        <img src="@/assets/vue.svg" class="size-32" alt="Vue logo" />
      </a>
      <a href="https://vuejs.org/" target="_blank">
        <img src="@/assets/shadcn.svg" class="size-32" alt="Shadcn logo" />
      </a>
    </div>
    <p>Click on the Tauri, Vite, and Vue logos to learn more.</p>

    <form class="row" @submit.prevent="greet">
      <input id="greet-input" v-model="name" placeholder="Enter a name..." />
      <button type="submit">Greet</button>
    </form>
    <p>{{ greetMsg }}</p>
  </main>
</template>