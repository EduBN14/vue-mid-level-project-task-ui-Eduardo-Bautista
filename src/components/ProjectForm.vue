

<script setup>
    import { ref } from 'vue';
    import { useProjectStore } from '../store/projectStore';

    const submitForm =  async () => {
        await projectStore.createProject(newProject.value);
        newProject.value = { name: '', description: '', priority: '', status: '' };
    }
    
    const projectStore = useProjectStore();

    const newProject = ref({
        id: Math.random().toString(36).substr(2, 9),
        name: '',
        description: '',
        priority: '',
        status: ''
    });



</script>

<template>
    <form class="space-x-4" @submit.prevent="submitForm">
        <input class="border p-2 mb-2 w-64" v-model="newProject.name" placeholder="Name">
        <input class="border p-2 mb-2 w-64" v-model="newProject.description" placeholder="Description">
        <select class="border p-2 mb-2 w-64" v-model="newProject.priority" placeholder="prioridad">
            <option value="">Prioridad</option>
            <option value="low">Baja</option>
            <option value="medium">Media</option>
            <option value="high">Alta</option>
        </select>
        <select class="border p-2 mb-2 w-64" v-model="newProject.status" placeholder="Estado">
            <option value="">Estado</option>
            <option value="active">pendiente</option>
            <option value="inactive">en progreso</option>
            <option value="completed">completado</option>
        </select>
        <button class="border p-2 mb-2 w-64 hover:bg-gray-100" type="submit">Create Project</button>
    </form>
</template>