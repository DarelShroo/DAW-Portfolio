<template>
  <section>
    <h3>Counter: {{ counter }}</h3>
    <h3>Square {{ square }}</h3>
    <div>
      <button @click="counter++">+1</button>
      <button @click="counter--">-1</button>
    </div>
  </section>
</template>

<script lang="ts">
import { userCounter } from '@/composables/useCounter';
import { defineComponent } from 'vue';

export default defineComponent({
  props: {
    value: { type: Number, required: true },
  },
  setup(props) {
    const { counter, square } = userCounter(props.value);
    return {
      counter,
      square,
    };
  },
});
/*import { ref, computed } from 'vue';

interface Props {
    value?: number,
    text: string
}

const props = defineProps<Props>();

*/
</script>
