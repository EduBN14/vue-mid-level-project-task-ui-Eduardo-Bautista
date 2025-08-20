
<script setup>
import { onMounted } from 'vue';
import HeadComponent from '../components/HeadComponent.vue';
import { useProjectStore } from '../store/projectStore';
import ProjectForm from '../components/ProjectForm.vue';

const projectStore = useProjectStore();
const projectsFiltered = projectStore.filteredProjects;
onMounted(() => {
  projectStore.fetchProjects();
});
</script>

<template>
  <div class="items-center container mx-auto text-center">
  <HeadComponent />
  <h1 class="text-2xl font-bold p-4">Project List</h1>
  <ProjectForm />
  <ul>
    <li v-for="project in projectsFiltered" :key="project.id">{{ project.name }}</li>
  </ul>
  <h2 v-if="projectStore.loading">Cargando...</h2>
  <h2 v-else-if="projectStore.error">{{ projectStore.error }}</h2>
  <div class="text-center" v-else>
    <table class="border border-collapse border-gray-300 w-full">
      <thead>
        <tr>
          <th class="border border-gray-300 px-4 py-2">ID</th>
          <th class="border border-gray-300 px-4 py-2">Name</th>
          <th class="border border-gray-300 px-4 py-2">Description</th>
          <th class="border border-gray-300 px-4 py-2">Priority</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="project in projectStore.projects" :key="project.id">
          <td class="border border-gray-300 px-4 py-2">{{ project.id }}</td>
          <td class="border border-gray-300 px-4 py-2">{{ project.name }}</td>
          <td class="border border-gray-300 px-4 py-2">{{ project.description }}</td>
          <td class="border border-gray-300 px-4 py-2">{{ project.priority }}</td>
        </tr>
      </tbody>
    </table>
  </div>
  </div>
</template>