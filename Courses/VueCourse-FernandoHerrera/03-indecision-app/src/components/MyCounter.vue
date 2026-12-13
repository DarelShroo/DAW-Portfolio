<template>
    <section>
        <h3>Counter: {{ counter }}</h3>
        <h3 data-testid="square-label">Square: {{ square }}</h3>
        <div>
            <button class="btn" @click="counter++">+1</button>
            <button class="btn" @click="counter--">-1</button>
        </div>
    </section>
</template>

<script setup lang="ts">
import { userCounter } from '@/composables/useCounter';

const {counter, square} = userCounter()

/*interface Props {
    value?: number,
}

const props = defineProps<Props>();*/

</script>

<style>
.btn {
    @apply bg-blue-500 p-5 rounded mr-2 hover:bg-blue-700
}
</style>