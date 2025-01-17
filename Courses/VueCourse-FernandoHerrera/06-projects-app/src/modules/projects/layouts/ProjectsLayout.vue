<template>
    <div class="flex flex-col">
        <!--top menu-->
        <top-menu></top-menu>
        <main class="flex flex-row">
            <!-- Side Menu-->
             <side-menu />
            <!-- Router View -->
             <router-view />
        </main>
    </div>
</template>

<script setup lang="ts">

import TopMenu from '../../common/components/TopMenu.vue';
import SideMenu from '../components/SideMenu.vue';
</script>

<style scoped>

</style>