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

  const { messages } = defineProps<Props>();
  watch(
    () => messages,
    (newMessages) => {
      console.log('messages cambió', newMessages.length);
      chatRef.value?.scrollTo({
        top: chatRef.value.scrollHeight,
        behavior: 'smooth',
      });
    },
    { deep: true },
  );
</script>

<style scoped></style>
