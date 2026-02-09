<template>
  <div>
    <button @click="addModal">open modal</button>
  </div>
  <div :class="{ hidden: !showModal}" >
    <p>{{ countend.count }}</p>
    <router-link to="/">Home</router-link>
  </div>
</template>

<script setup>
import { counter } from "../stores/counter.js";
import {ref} from "vue";
const countend = counter();

const showModal = ref(false);

function addModal(){
  showModal.value = true;
}
</script>