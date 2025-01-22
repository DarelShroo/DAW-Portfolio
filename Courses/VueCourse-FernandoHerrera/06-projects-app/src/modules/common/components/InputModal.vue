<template>
  <dialog class="modal" :open="open">
    <div class="modal-box">
      <h3 class="text-lg font-bold" v-text="title"></h3>
      <h6 v-text="subTitle"></h6>
      <p class="py-4" v-text="description"></p>
      <div class="modal-action flex flex-col">
        <form method="dialog" @submit.prevent="submitValue">
          <input
            ref="inputRef"
            type="text"
            :placeholder="placeHolder ?? 'Ingrese un valor'"
            class="input input-border input-primary w-full flex-1"
            v-model="inputValue"
          />
          <div class="flex justify-end mt-5">
            <button @click="$emit('close')" class="btn mr-4">Close</button>
            <button type="submit" class="btn btn-primary">Aceptar</button>
          </div>
          <!-- if there is a button in form, it will close the modal -->
        </form>
      </div>
    </div>
  </dialog>
  <div class="modal-backdrop fixed top-0 left-0 z-100 bg-black opacity-50 w-screen h-screen"></div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
interface Props {
  open: boolean
  placeHolder: string,
  title: string,
  description: string,
  subTitle?: string
}

const props = defineProps<Props>()

const emits = defineEmits<{
  close: [void]
  value: [text: string]
}>()

const inputValue = ref('')
const inputRef = ref<HTMLInputElement | null>(null)

watch(props, ({open}) => {
  if (open) {
    inputRef.value?.focus()
  }
})

const submitValue = () => {
  if (!inputValue.value) {
    inputRef.value?.focus()
    return
  }
  emits('value', inputValue.value.trim())
  emits('close')

  inputValue.value = ''
}
</script>

<style scoped></style>
