<template>
    <section>
        <img v-if="!showPokemon" class="brightness-0 h-[200px]" :src="pokemonImage()" />
        <img v-else class="fade-in h-[200px]" :src="pokemonImage()" alt="Pokemon image" />
    </section>
</template>

<script setup lang="ts">
import {computed} from 'vue'
interface Props {
    pokemonId: number,
    showPokemon?: boolean
}

//Se utiliza para valores por defecto en las props.
const props = withDefaults(defineProps<Props>(), {
    showPokemon: false
})

const pokemonImage = computed(() => 
    () => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${props.pokemonId}.svg`
)
</script>

<style scoped>
img {
    user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    -webkit-user-drag: none;
    -webkit-user-select: none;
}
</style>