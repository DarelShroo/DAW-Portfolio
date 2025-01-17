<template>
  <div class="overflow-x-auto w-full">
    <table class="table">
      <!-- head -->
      <thead>
        <tr>
          <th></th>
          <th>Proyecto</th>
          <th>Tareas</th>
          <th>Avance</th>
        </tr>
      </thead>
      <tbody>
        <tr class="hover">
          <th>2</th>
          <td>Hart Hagerty</td>
          <td>Desktop Support Technician</td>
          <td>Purple</td>
        </tr>
      </tbody>
    </table>

    <input-modal
      :place-holder="'Nombre del proyecto'"
      :title="'Hello!'"
      :sub-title="'Dale un nombre único a tus proyectos'"
      :description="'Press ESC key or click the button bwelow to close'"
      :open="modelOpen"
      @close="modelOpen = false"
      @value="onNewValue($event)"
    />

    <fab-button @click="modelOpen = true">
      <add-circle />
    </fab-button>

    <custom-modal :open="customModalOpen">
      <template #header>
        <h1 class="text-3xl">Titulo del Modal</h1>
      </template>

      <template #body>
        <p>Body</p>
      </template>

      <template #footer>
        <div class="flex justify-end">
          <button @click="customModalOpen = false" class="btn mr-4">Close</button>
          <button class="btn btn-primary">Aceptar</button>
        </div>
      </template>
    </custom-modal>

    <fab-button @click="customModalOpen = true" :position="'bottom-left'">
      <modal-icon />
    </fab-button>
  </div>
</template>

<script setup lang="ts">
import FabButton from '@/modules/common/components/FabButton.vue'
import AddCircle from '@/modules/common/icons/AddCircle.vue'
import InputModal from '@/modules/common/components/InputModal.vue'
import { ref } from 'vue'
import CustomModal from '@/modules/common/components/CustomModal.vue'
import ModalIcon from '@/modules/common/icons/ModalIcon.vue'

const modelOpen = ref(false)
const customModalOpen = ref(false)

const onNewValue = (projectName: string) => {
  console.log(projectName)
}
</script>

<style scoped>
.top-left {
  @apply top-10 left-10;
}
.top-right {
  @apply top-10 right-10;
}
.bottom-left {
  @apply bottom-10 left-10;
}
.bottom-right {
  @apply bottom-10 right-10;
}
</style>
