<script setup lang="ts">
    import { useCounterStore } from '@/stores/counter';

    const counter = useCounterStore()
</script>
<template>
    <p>asdasdasds</p>
    <p>{{ counter.count }}</p>

    <button @click="counter.increment()">КЛИК</button>
</template>