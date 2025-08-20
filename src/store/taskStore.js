import axios from "axios";
import { defineStore } from "pinia";

export const useTaskStore = defineStore("task", {
    state: () => ({
        tasks: [],
        loading: false,
        error: null,
    }),
    actions: {
        async fetchTasks() {
            this.loading = true;
            try {
                const response = await axios.get("https://681507e7225ff1af162aeb7e.mockapi.io/api/v1/tasks");
                this.tasks = response.data;
            } catch (error) {
                this.error = "Error al cargar las tareas";
            } finally {
                this.loading = false;
            }
        },
        async createTask(newTask) {
            this.loading = true;
            try {
                const response = await axios.post("https://681507e7225ff1af162aeb7e.mockapi.io/api/v1/tasks", newTask);
                this.tasks.unshift(response.data);
            } catch (error) {
                this.error = "Error al crear la tarea";
            } finally {
                this.loading = false;
            }
        }
    }
})