import { createRouter, createWebHistory } from 'vue-router'
import { currentFirebaseUser, waitForFirebaseAuth } from '@/services/firebaseAuth'
import AddBookView from '@/views/AddBookView.vue'
import AboutView from '@/views/AboutView.vue'
import BookDataMarketplaceView from '@/views/BookDataMarketplaceView.vue'
import CountBookAPIView from '@/views/CountBookAPIView.vue'
import FirebaseRegisterView from '@/views/FirebaseRegisterView.vue'
import FirebaseSigninView from '@/views/FirebaseSigninView.vue'
import GetAllBookAPIView from '@/views/GetAllBookAPIView.vue'
import GetBookCountView from '@/views/GetBookCountView.vue'
import HomeView from '@/views/HomeView.vue'
import LogoutView from '@/views/LogoutView.vue'
import RoleDashboardView from '@/views/RoleDashboardView.vue'
import WeatherView from '@/views/WeatherView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView,
    meta: { requiresAuth: true }
  },
  {
    path: '/register',
    name: 'FirebaseRegister',
    component: FirebaseRegisterView,
    meta: { guestOnly: true }
  },
  {
    path: '/firebase-login',
    alias: ['/FireLogin', '/login'],
    name: 'FirebaseLogin',
    component: FirebaseSigninView,
    meta: { guestOnly: true }
  },
  {
    path: '/dashboard',
    name: 'RoleDashboard',
    component: RoleDashboardView,
    meta: { requiresAuth: true }
  },
  {
    path: '/logout',
    name: 'Logout',
    component: LogoutView,
    meta: { requiresAuth: true }
  },
  {
    path: '/addbook',
    name: 'AddBook',
    component: AddBookView,
    meta: { requiresAuth: true }
  },
  {
    path: '/book-count',
    name: 'BookCount',
    component: GetBookCountView
  },
  {
    path: '/data-marketplace',
    name: 'BookDataMarketplace',
    component: BookDataMarketplaceView
  },
  {
    path: '/WeatherCheck',
    alias: ['/weather'],
    name: 'GetWeather',
    component: WeatherView
  },
  {
    path: '/CountBookAPI',
    name: 'CountBookAPI',
    component: CountBookAPIView
  },
  {
    path: '/GetAllBookAPI',
    name: 'GetAllBookAPI',
    component: GetAllBookAPIView
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'Home' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach(async (to) => {
  await waitForFirebaseAuth()

  if (to.meta.requiresAuth && !currentFirebaseUser.value) {
    return {
      name: 'FirebaseLogin',
      query: { redirect: to.fullPath }
    }
  }

  if (to.meta.guestOnly && currentFirebaseUser.value) {
    return { name: 'RoleDashboard' }
  }
})

export default router
