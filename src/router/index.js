import Vue from 'vue'
import VueRouter from 'vue-router'

import Login from '@/views/login/Login.vue'
import Layout from '@/views/Layout.vue'
import Home from '@/components/Home.vue'
Vue.use(VueRouter)

const router = new VueRouter({
  routes: [
    {
      path: '/',
      redirect: '/login',
      meta: { title: '教学系统登录' }
    },
    {
      path: '/login',
      component: Login,
      meta: {
        title: '教学系统登录'
      }
    },
    {
      path: '/layout',
      component: Layout,
      children: [
        {
          path: '/home',
          component: Home,
          meta: { title: '教学管理系统' }
        },
        {
          path: '/admin/studentManagement',
          component: () => import('@/views/admin/StudentManagement.vue'),
          meta: { title: '教学管理系统' }
        },
        {
          path: '/admin/teacherManagement',
          component: () => import('@/views/admin/TeacherManagement.vue'),
          meta: { title: '教学管理系统' }
        },
        {
          path: '/admin/checkClass',
          component: () => import('@/views/admin/CheckClass.vue'),
          meta: { title: '教学管理系统' }
        },
        {
          path: '/admin/classManagement',
          component: () => import('@/views/admin/ClassManagement.vue'),
          meta: { title: '教学管理系统' }
        },
        {
          path: '/teacher/assignClass',
          component: () => import('@/views/teacher/AssignClass.vue'),
          meta: { title: '教学管理系统' }
        },
        {
          path: '/teacher/myClass',
          component: () => import('@/views/teacher/MyClass.vue'),
          meta: { title: '教学管理系统' }
        },
        {
          path: '/teacher/myClassDetail',
          component: () => import('@/views/teacher/MyClassDetail.vue'),
          meta: {
            title: '教学管理系统'
          }
        },
        {
          path: '/student/selectCenter',
          component: () => import('@/views/student/SelectCenter.vue'),
          meta: { title: '教学管理系统' }
        },
        {
          path: '/student/mySelectClass',
          component: () => import('@/views/student/MySelectClass.vue'),
          meta: { title: '教学管理系统' }
        }
      ],
      meta: {
        title: '教学管理系统'
      }
    }
  ]
})

// 网页标签名称设置
router.beforeEach((to, from, next) => {
  if (to.meta && to.meta.title) {
    document.title = to.meta.title
  }
  next()
})

export default router
