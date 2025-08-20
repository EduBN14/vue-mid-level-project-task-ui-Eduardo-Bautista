<script setup>
import { onMounted } from 'vue';
import HeadComponent from '../components/HeadComponent.vue';
import { useTaskStore } from '../store/taskStore';
import TaskForm from '../components/TaskForm.vue';

const taskStore = useTaskStore();

onMounted(() => {
    taskStore.fetchTasks();
});
</script>

<template>
    <div class="container mx-auto text-center">
    <HeadComponent />
    <h1 class="text-2xl font-bold mb-4">Task List</h1>
    <TaskForm />
    <ul class="grid grid-cols-2 gap-4">
        <li class="border-2 py-2 text-center" v-for="task in taskStore.tasks" :key="task.id">({{ task.id }}) {{ task.title }} <br> {{ task.status }} <br> {{ task.priority }}</li>
    </ul>
    </div>
</template>