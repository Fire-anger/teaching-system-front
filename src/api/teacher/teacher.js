import request from '@/utils/request'

// 课程申请
export const assignClass = (classForm) => {
  return request.post('/teacher/assignClass', classForm)
}

// 根据教师id获取教师的课程申请  利用路径传参
export const getAssignClassMessage = (teacherId, passStatus) => {
  return request.get(`/teacher/getAssignClass/${teacherId}/${passStatus}`)
}

// 根据课程id获取对应的课程信息
export const getAssignClassMessageByClassId = (classId) => {
  return request.get(`/teacher/getAssignClass/${classId}`)
}

// 根据课程id获取学生信息
export const getStudentMessageByClassId = (sendMessageForPage) => {
  return request.post('/teacher/getStudentMessageByClassId', sendMessageForPage)
}

// 根据课程id和学生id修改学生成绩  路径传参
export const modifyStudentScore = (classId, studentId, score) => {
  return request.post(`/teacher/modifyStudentScore/${classId}/${studentId}/${score}`)
}
