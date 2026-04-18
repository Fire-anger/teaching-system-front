<!-- 我的课程 教师端 -->
<template>
  <div>
    <el-empty description="暂无课程" v-if="teacherCourse.length === 0"></el-empty>
    <CourseItem v-for="item in teacherCourse" :classStatus="item.classStatus" :key="item.id" @gotoCourseDetail="goToCourseDetail(item.id)">
        <template slot="title">{{ item.name }}</template>
    </CourseItem>
  </div>
</template>

<script>
import CourseItem from '@/components/CourseItem.vue'
import { getAssignClassMessage } from '@/api/teacher/teacher'
import { getUserInfo } from '@/utils/storage'
export default {
  components: {
    CourseItem
  },
  created () {
    this.userInfo = getUserInfo()
    this.getAssignClassMessage()
  },
  data () {
    return {
      userInfo: {}, // 获取用户登录信息
      teacherCourse: []
    }
  },
  methods: {
    // 根据教师id获取已通过的课程信息
    async getAssignClassMessage () {
      const result = await getAssignClassMessage(this.userInfo.identifyId, 1)
      if (result.data.code === 1) {
        this.teacherCourse = result.data.data
        // console.log(this.teacherCourse)
      }
    },
    // 跳转页面，并发送当前课程id
    async goToCourseDetail (id) {
      // console.log(id)
      this.$router.push({
        path: '/teacher/myClassDetail',
        query: { id }
      }) // 将课程id传递给MyClassDetail
    }
  }
}
</script>

<style scope>

</style>
