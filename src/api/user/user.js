import request from '@/utils/request'

// 登录请求
export const login = (form) => {
  return request.post('/user/login', form)
}

// 修改密码
export const modifyPassword = (form) => {
  return request.post('/user/modifyPassword', form)
}
