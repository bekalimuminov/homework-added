<template>
  <div>
    <button @click="addModal">open modal</button>
  </div>
  <div :class="{ hidden: !showModal}">
    <button @click="countend.increment()">+</button>
    <p>{{ countend.count }}</p>
    <button @click="countend.dincrement()">-</button>

    <h2 v-if="useAuth.isLogin"> hello {{ useAuth.username }}</h2>
    <router-link to="/about">About</router-link>
  </div>
</template>

<script setup>
import { counter } from "../stores/counter.js";
import {ref} from "vue";
import { auth } from "../stores/auth.js";

const useAuth = auth();
const countend = counter();
const showModal = ref(false);
const userName = prompt("What is your name?");
const errorName = userName && userName.trim() !== '' ? userName : 'isimsiz';

useAuth.login(errorName);



function addModal(){
  showModal.value = true;
}
</script>