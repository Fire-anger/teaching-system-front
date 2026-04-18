import request from '@/utils/request'

// 存储开启选课的三个信息到浏览器本地
export const saveChoiceClassMessage = (choiceClassMessage) => {
  localStorage.setItem('ChoiceClassMessage', JSON.stringify(choiceClassMessage))
}

// 获得开启选课的三个信息
export const getChoiceClassMessage = () => {
  return JSON.parse(localStorage.getItem('ChoiceClassMessage') === null ? '' : localStorage.getItem('ChoiceClassMessage'))
}

// 存储 当前处于选课中的课程id 到浏览器本地
export const saveClassStatus1Ids = (classStatus1Ids) => {
  localStorage.setItem('classStatus1Ids', JSON.stringify(classStatus1Ids))
}

// 获得 当前处于选课中的课程id
export const getClassStatus1Ids = () => {
  return JSON.parse(localStorage.getItem('classStatus1Ids') === null ? '' : localStorage.getItem('classStatus1Ids'))
}

// 分页查询学生信息  利用Query传参 传递的参数名和后端的参数名一致
export const getStudentMessage = (queryStudentParam) => {
  return request.post('/admin/getStudentPage', queryStudentParam)
}

// 添加学生
export const addStudentMessage = (addStudentForm) => {
  return request.post('/admin/addStudent', addStudentForm)
}

// 修改学生信息
export const modifyStudentMessage = (modifyStudentForm) => {
  return request.post('/admin/modifyStudent', modifyStudentForm)
}

// 删除学生信息 Query传参
export const deleteStudentMessage = (ids) => {
  return request.delete('/admin/deleteStudent', { params: { ids } })
}

// 分页查询教师信息
export const getTeacherMessage = (tableData) => {
  return request.post('/admin/getTeacherPage', tableData)
}

// 添加教师信息
export const addTeacherMessage = (addTeacherForm) => {
  return request.post('/admin/addTeacher', addTeacherForm)
}

// 修改教师信息
export const modifyTeacherMessage = (modifyTeacherForm) => {
  return request.post('/admin/modifyTeacher', modifyTeacherForm)
}

// 删除教师信息  Query传参
export const deleteTeacherMessage = (ids) => {
  return request.delete('/admin/deleteTeacher', { params: { ids } })
}

// 根据传入的状态查询对应的课程信息  路径传参
export const getAssignClass = (passStatus) => {
  return request.get(`/admin/getAssignClass/${passStatus}`)
}

// 根据课程id修改passStatus
export const modifyPassStatusByClassId = (id, passStatus) => {
  return request.get(`/admin/modifyPassStatus/${id}/${passStatus}`)
}

// 分页查询通过审批的课程
export const getPassClassPage = (sendDataForRequest) => {
  return request.post('/admin/getPassClass', sendDataForRequest)
}

// 获取所有的教师姓名
export const getAllTeacherName = () => {
  return request.get('/admin/getAllTeacherName')
}

// 修改已通过的课程信息，主要是给课程安排上课时间和上课地点
export const modifyAssignClassMessage = (assignClassFormData) => {
  return request.post('/admin/assignClass', assignClassFormData)
}

// 删除已通过的课程信息  Query传参
export const deleteAssignClass = (ids) => {
  return request.delete('/admin/deleteAssignClass', { params: { ids } })
}

// 修改课程状态  url路径传参
export const modifyClassStatus = (id) => {
  return request.get(`/admin/modifyAssignClassStatus/${id}`)
}

// 根据课程的ids修改课程状态 json传参和路径传参
export const modifyClassStatusByIds = (ids, classStatus) => {
  return request.post(`/admin/modifyClassStatusByIds/${classStatus}`, ids)
}

// 重新排课
export const reassignClass = (ids) => {
  return request.get('/admin/reassignClass', { params: { ids } })
}
