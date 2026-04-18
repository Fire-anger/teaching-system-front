import request from '@/utils/request'

// 分页查询课程状态为待选的课程
export const getClassByClassStatus = (sendDataForRequest) => {
  return request.post('/student/getClassByClassStatus', sendDataForRequest)
}

// 根据教师id返回教师信息
export const getTeacherMessageByTeacherId = (id) => {
  return request.get(`/student/getTeacherMessageByTeacherId/${id}`)
}

// 将学生和课程添加到课程学生关联表
export const addStudentIntoClass = (classStudentInfo) => {
  return request.post('/student/addStudentIntoClass', classStudentInfo)
}

// 通过课程状态来获取课程id列表
// export const getClassIdsByClassStatus = (classStatus) => {
//   return request.get(`/student/getClassIds/${classStatus}`)
// }

// 判断课程学生关联表中是否有当前学生id和课程id这行数据
export const existOrNot = (classStudentIds) => {
  return request.post('/student/existOrNot', classStudentIds)
}

// 根据课程id和学生id删除对应的数据 路径传参
export const deleteClassStudent = (classId, studentId) => {
  return request.delete(`student/deleteClassStudent/${classId}/${studentId}`)
}

// 根据学生id查询已加入的课程
export const getChosenClassByStudentIdPage = (pageSendInfo) => {
  return request.post('/student/getChosenClassByStudentIdPage', pageSendInfo)
}

// 根据课程id查询已选课程的详细信息   路径传参
export const getClassDetailMessage = (classId) => {
  return request.post(`/student/getClassDetailMessage/${classId}`)
}
