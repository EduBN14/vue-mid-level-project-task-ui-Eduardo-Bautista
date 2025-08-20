import { createRouter, createWebHistory } from 'vue-router'
import ProjectList from '../views/ProjectList.vue'
import TaskList from '../views/TaskList.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
        path: '/',
        name: 'Home',
        component: ProjectList
    },
    {
        path: '/Task',
        name: 'Task',
        component: TaskList
    }
  ]
})

export default router