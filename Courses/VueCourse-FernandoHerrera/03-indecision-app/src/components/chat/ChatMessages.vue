<template>
  <div ref="chatRef">
    <ChatBubble v-for="message in messages" :key="message.id" v-bind="message">
    </ChatBubble>
  </div>
</template>

<script setup lang="ts">
  import type { ChatMessage } from '../interfaces/chat-message.interface';
  import ChatBubble from './ChatBubble.vue';
  import { ref, watch } from 'vue';

  interface Props {
    messages: ChatMessage[];
  }


  const chatRef = ref<HTMLDivElement | null>(null);

  const props = defineProps<Props>();

  watch(props, () => {

    setTimeout(() => {
      
      chatRef.value?.scrollTo({
        top: chatRef.value.scrollHeight,
        behavior: 'smooth'
      })

    }, 100)


  })

</script>

<style scoped></style>
