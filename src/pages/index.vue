<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>
<template>
    Home
    <ul>
        <li v-for="i in [1, 2, 3, 4, 5]" :key="i">
            <RouterLink :to="{ name: '/users/[id]/', params: { id: i } }">User {{ i }}</RouterLink>
        </li>
    </ul>
</template>