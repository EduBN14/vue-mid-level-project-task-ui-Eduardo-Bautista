import axios from "axios";
import { defineStore } from "pinia";

export const useProjectStore = defineStore("project", {
  state: () => ({
    projects: [],
    loading: false,
    error: null,
    filteredStatus: "todos",
    filteredPriority: "todos"
  }),
  getters: {
    filteredProjects: (state) => {
      return state.projects.filter((project) => {
        const statusMatch = state.filteredStatus === "todos" || project.status === state.filteredStatus;
        const priorityMatch = state.filteredPriority === "todos" || project.priority === state.filteredPriority;
        return statusMatch && priorityMatch;
      });
    }
  },
  actions: {
    async fetchProjects() {
      this.loading = true;
      try {
        const response = await axios.get("https://681507e7225ff1af162aeb7e.mockapi.io/api/v1/projects");
        this.projects = response.data;
      } catch (error) {
        this.error = "Error al cargar los Projects";
      } finally {
        this.loading = false;
      }
    },
    async createProject(newProject) {
      this.loading = true;
      try {
        const response = await axios.post("https://681507e7225ff1af162aeb7e.mockapi.io/api/v1/projects", newProject);
        this.projects.unshift(response.data);
      } catch (error) {
        this.error = "Error al crear el Project";
      } finally {
        this.loading = false;
      }
    }
  },
});