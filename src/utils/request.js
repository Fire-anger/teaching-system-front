import axios from 'axios'
import { getUserLoginToken, removeUserLoginToken, removeUserInfo } from './storage'
import { Loading, Message } from 'element-ui'
import router from '@/router/index'
// import { options } from 'less'

const service = axios.create({
  baseURL: '/api',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 自定义加载界面的选项
const options = {
  lock: true,
  background: 'rgba(20, 20, 20, 0.6)'
}

// 添加请求拦截器
service.interceptors.request.use(function (config) {
  // 在发送请求之前做些什么
  // 在发起请求时显示一个全局的加载状态，提升用户体验
  Loading.service(options)
  config.headers.authentication = getUserLoginToken()
  return config
}, function (error) {
  // 对请求错误做些什么
  console.log(error)
  return Promise.reject(error)
})

// 添加响应拦截器
service.interceptors.response.use(function (response) {
  // 2xx 范围内的状态码都会触发该函数。
  // 对响应数据做点什么
  // 关闭全局加载状态
  Loading.service(options).close()
  return response
}, function (error) {
  // 超出 2xx 范围的状态码都会触发该函数。
  // 对响应错误做点什么
  Loading.service(options).close()
  // jwt无效或过期
  if (error && error.response) {
    switch (error.response.status) {
      case 401: {
        Message.error('jwt令牌无效或过期，请重新登录')
        // 移除jwt和用户登录信息
        removeUserLoginToken()
        removeUserInfo()
        router.push('/login')
        break
      }
      case 405:
        Message.error('请求失败，请稍后再试')
        break
    }
  }
  return Promise.reject(error)
})

export default service
