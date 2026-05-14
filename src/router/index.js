import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { title: 'Login' }
  },
  {
    path: '/',
    name: 'Layout',
    component: () => import('../layout/MainLayout.vue'),
    redirect: '/home',
    children: [
      { path: 'home', name: 'Home', component: () => import('../views/Home.vue'), meta: { title: 'Home' } },
      { path: 'workflow', name: 'Workflow', component: () => import('../views/Workflow.vue'), meta: { title: 'Workflow' } },
      { path: 'workflow/create', name: 'WorkflowCreate', component: () => import('../views/WorkflowEditor.vue'), meta: { title: 'Create Workflow' } },
      { path: 'workflow/edit/:id', name: 'WorkflowEdit', component: () => import('../views/WorkflowEditor.vue'), meta: { title: 'Edit Workflow' } },
      { path: 'tasks', name: 'Tasks', component: () => import('../views/Tasks.vue'), meta: { title: 'Tasks' } },
      { path: 'settings', name: 'Settings', component: () => import('../views/Settings.vue'), meta: { title: 'Settings' } }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.path !== '/login' && !token) {
    next('/login')
  } else if (to.path === '/login' && token) {
    next('/')
  } else {
    next()
  }
})

export default router
