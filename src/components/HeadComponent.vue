<script setup>
</script>

<template>
    <div class="grid grid-row-2 bg-blue-500 py-4 mx-auto space-x-16 text-2xl text-center">
        <h1 class="text-white">My Project Management App</h1>
        <div class="flex justify-between">
        <router-link to="/" class="text-white mr-4 hover:text-gray-300">Project List</router-link>
        <router-link to="/Task" class="text-white hover:text-gray-300">Task</router-link>
        </div>
    </div>
</template>