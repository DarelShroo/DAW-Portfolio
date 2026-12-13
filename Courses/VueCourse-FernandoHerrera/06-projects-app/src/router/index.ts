import { createRouter, createWebHistory } from 'vue-router'
import ProjectsView from '@/modules/projects/views/ProjectsView.vue'
import ProjectView from '@/modules/projects/views/ProjectView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      redirect: { name: 'projects' },
      component: () => import('@/modules/projects/layouts/ProjectsLayout.vue'),
      children: [
        {
          path: 'projects',
          name: 'projects',
          component: ProjectsView
        },
        {
          path: 'project/:id',
          name: 'project',
          props: true,
          component: ProjectView
        }
      ]
    }
  ],
})

export default router
