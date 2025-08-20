<script setup>
import { ref } from 'vue';
import { useTaskStore } from '../store/taskStore';

const taskStore = useTaskStore();

const newTask = ref({
    title: '',
    description: '',
    priority: '',
    status: 'incomplete'
});

const createTask = async () => {
    await taskStore.createTask(newTask.value);
    newTask.value = {
        id: Math.random().toString(36).substr(2, 9),
        title: '',
        description: '',
        priority: '',
        status: 'incomplete'
    };
};

</script>

<template>
    <div class="text-center">
    <div class="mb-4 border p-4 rounded">
        <h2 class="text-xl font-semibold mb-2">Create New Task</h2>
    <form class="flex space-x-4 items-start mx-auto" @submit.prevent="createTask">
        <input class="border p-2 mb-2 w-64" v-model="newTask.title" placeholder="Title" required />
        <textarea class="border p-2 mb-2 w-64" v-model="newTask.description" placeholder="Description" required></textarea>
        <select class="border p-2 mb-2 w-64" v-model="newTask.priority">
            <option value="">Elije la prioridad</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
        </select>
        <button type="submit">Create Task</button>
    </form>
    </div>
    </div>
</template>