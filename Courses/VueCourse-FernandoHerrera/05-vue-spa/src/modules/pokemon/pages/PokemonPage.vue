<template>
  <section>
    <h1 class="text-3xl font-bold">
      Pokémon <small class="text-blue-500">#{{ id }}</small>
    </h1>
    <img
      :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`"
      alt="Pokemon"
      class="w-[200px] h-[200px] mt-5"
    >
  </section>

  <RouterLink 
    :to="{ name: 'pokemon', params: { id: id + 1  } }"
    class="bg-blue-500 text-white p-2 rounded mt-5 text-center hover:bg-blue-700"
  >
    Siguiente
  </RouterLink>
</template>

<script setup lang="ts">
  interface Props {
    id: number;
  }

  const props = defineProps<Props>();

</script>

<style scoped></style>
