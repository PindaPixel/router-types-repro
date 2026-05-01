<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute("/users/[id]/");
</script>

<template>
    User {{ route.params.id }}
</template>