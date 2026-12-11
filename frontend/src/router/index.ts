import App from '@/App.vue'
import Login from '@/pages/auth/components/loginForm.vue'
import Register from '@/pages/auth/components/registerForm.vue'
import MainPage from '@/pages/main/mainPage.vue'
import Home from '@/pages/home/homePage.vue'
import { createRouter, createWebHistory } from 'vue-router'
import AuthView from '@/pages/auth/authPage.vue'
import Profile from '@/pages/home/pages/profilePage.vue'
import Template from '@/pages/home/pages/templatesPage.vue'
import Quest from '@/pages/home/pages/questPage.vue'
import Calendar from '@/pages/home/components/questComponents/calendarView.vue'
import Table from '@/pages/home/components/questComponents/tableView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: 'landing-page',
      component: MainPage
    },
    {
      path: "/auth",
      name: 'auth-page',
      component: AuthView,
      children:[
        {
          path: '/login',
          name: 'login',
          component: Login
        },
        {
          path: '/register',
          name: 'register',
          component: Register
        }
      ]
    },
    
    {
      path: '/home',
      name:'home-page',
      components: Home, 
      children: [
        {
          path: '/profile',
          name: 'profile-page',
          component: Profile,          
        },
        {
          path: '/template',
          name: 'template-page',
          component: Template,
        },
        {
          path: '/quests',
          name: 'quests-page',
          component: Quest,
          children: [
            {
              path: '/calendar',
              name: 'calendar-page',
              component: Calendar
            },
            {
              path: '/table',
              name: 'table-page',
              component: Table
            }
          ]
        }
      ]
    }
  ],
})

export default router
