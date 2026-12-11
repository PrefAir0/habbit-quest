import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/auth",
      name: 'auth-page',
      component: Auth,
      children:[
        {
          path: '/login',
          name: 'login',
          component: LoginPage
        },
        {
          path: '/register',
          name: 'register',
          component: LoginPage
        }
      ]
    },
    {
      path: "/main",
      name: 'landing-page',
      component: MainPage
    },
    {
      path: '/user',
      name:'user-page',
      components: UserPage, 
      children: [
        {
          path: '/profile',
          name: 'profile-page',
          component: ProfilePage,          
        },
        {
          path: '/template',
          name: 'template-page',
          component: TemplatePage,
        },
        {
          path: '/quests',
          name: 'quests-page',
          component: QuestPage,
          children: [
            {
              path: '/calendar',
              name: 'calendar-page',
              component: CalendarPage
            },
            {
              path: '/table',
              name: 'table-page',
              component: TablePage
            }
          ]
        }
      ]
    }
    
  ],
})

export default router
