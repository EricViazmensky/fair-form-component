<script setup lang="ts">
import { RouterView, RouterLink } from "vue-router";
</script>

<template>
  <header>
    <nav>
    <router-link :to="{name: 'home'}">Home</router-link> ||
    <router-link :to="{name: 'survey'}">Survey</router-link>
    </nav>
  </header>
  <RouterView></RouterView>
</template>
<style></style>
