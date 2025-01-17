<template>
  <div class="bg-gray-100 flex justify-center items-center h-screen">
    <!-- Right: Login Form -->
  
    <form
      action="#"
      method="POST"
    >
      <h1 class="text-2xl font-semibold mb-4">
        Register
      </h1>

      <div class="mb-4">
        <label
          for="name"
          class="block text-gray-600"
        >Name</label>
        <input
          id="name"
          type="text"
          name="name"
          class="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
          autocomplete="off"
        >
      </div>
      <!-- Username Input -->
      <div class="mb-4">
        <label
          for="username"
          class="block text-gray-600"
        >Username</label>
        <input
          id="username"
          type="text"
          name="username"
          class="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
          autocomplete="off"
        >
      </div>
      <!-- Password Input -->
      <div class="mb-4">
        <label
          for="password"
          class="block text-gray-600"
        >Password</label>
        <input
          id="password"
          type="password"
          name="password"
          class="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
          autocomplete="off"
        >
      </div>
      <!-- Remember Me Checkbox -->
      <div class="mb-4 flex items-center">
        <input
          id="remember"
          type="checkbox"
          name="remember"
          class="text-blue-500"
        >
        <label
          for="remember"
          class="text-gray-600 ml-2"
        >Remember Me</label>
      </div>
      <!-- Forgot Password Link -->
      <div class="mb-6 text-blue-500">
        <a
          href="#"
          class="hover:underline"
        >Forgot Password?</a>
      </div>
      <!-- Login Button -->
      <button
        type="submit"
        class="bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-md py-2 px-4 w-full"
      >
        Register
      </button>

      <div class="mt-6 text-blue-500 text-center">
        <RouterLink
          :to="{name: 'login'}"
          class="hover:underline"
        >
          Login Here
        </RouterLink>
      </div>
    </form>
  </div>
</template>
  
  <script setup lang="ts">
  
  </script>
  
  <style scoped>
  
  </style>