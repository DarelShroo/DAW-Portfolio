<template>
  <section
    v-if="isLoading || randomPokemon.id === null"
    class="flex flex-col justify-center items-center w-screen h-screen"
  >
    <h1 class="text-3xl">Espere porfavor</h1>
    <h3 class="animate-pulse">Cargando Pokémons</h3>
  </section>

  <section
    v-else
    class="flex flex-col justify-center items-center w-screen h-screen"
  >
    <h1 class="m-5">¿Quién es este Pokémon?</h1>
    <h3>{{ gameStatus }}</h3>
    <div class="h-20">
        <button v-if="gameStatus !== GameStatus.Playing" class="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-800 transition-all" @click="getNextOptions()" >
            Play Now
        </button>
    </div>
    <!--Pokemon picture-->
    <PokemonPicture
      :pokemon-id="randomPokemon.id"
      :show-pokemon="gameStatus !== GameStatus.Playing"
    ></PokemonPicture>
    <!--Pokémon Options-->
    <PokemonOptions
      :options="options"
      :block-selection="gameStatus !== GameStatus.Playing"
      :correct-answer="randomPokemon.id"
      @selected-option="checkAnswer"
    ></PokemonOptions>
  </section>
</template>

<script setup lang="ts">
  import PokemonOptions from '../components/PokemonOptions.vue';
  import PokemonPicture from '../components/PokemonPicture.vue';
  import { usePokemonGame } from '../composables/usePokemonGame';
  import { GameStatus } from '../interfaces';

  const {
    gameStatus,
    isLoading,
    randomPokemon,
    pokemonsOptions: options,
    checkAnswer,
    getNextOptions
  } = usePokemonGame();


</script>
