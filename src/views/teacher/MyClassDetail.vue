<!-- 课程详细信息 教师端 -->
<template>
  <div>
    <MyClassDetailHead>
      <template slot="title">{{ courseInfo.name }}</template>
      <template slot="tag">
        <el-tag :type="courseInfo.tabType" size="mini" style="margin-left: 8px;">
          {{ courseInfo.classStatus }}
        </el-tag>
      </template>
      <template slot="time">{{ courseInfo.classTime }}</template>
      <template slot="place">{{ courseInfo.place }}</template>
      <template slot="description">{{ courseInfo.description }}</template>
    </MyClassDetailHead>
    <div>
      <el-tabs>
        <el-tab-pane label="学生列表" height="50vh" style="width: 100%;">
          <el-table :data="studentMessage" tooltip-effect="dark">
            <el-table-column prop="studentName" label="学生姓名" show-overflow-tooltip />
            <el-table-column prop="gender" label="性别" show-overflow-tooltip />
            <el-table-column prop="major" label="专业" show-overflow-tooltip />
            <el-table-column prop="classNumber" label="班级" show-overflow-tooltip />
            <el-table-column prop="score" label="成绩" show-overflow-tooltip />
            <el-table-column label="操作">
              <template slot-scope="scope">
                <el-button type="primary" @click="changeScore(scope.row)">输入成绩</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>

      <!-- 分页 -->
      <el-pagination class="pageList"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :page-sizes="[7, 8, 9, 10]"
      :page-size="sendMessageForPage.pageSize"
      :current-page="sendMessageForPage.page"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      style="text-align: center">
      </el-pagination>

      <!-- 输入学生成绩的对话框 -->
      <el-dialog title="请输入学生成绩" :visible.sync="dialogChooseStudentScoreVisible" style="text-align: center; width: 1200px;height: 900px;margin: 0 auto;">
        <el-form>
          <el-form-item  style="text-align: center;">
            <el-input v-model="score" style="width: 300px"></el-input>
          </el-form-item>
          <el-form-item style="text-align: center;">
            <el-button type="primary" @click="modifyStudentScore">确定</el-button>
            <el-button @click="dialogChooseStudentScoreVisible=false">取消</el-button>
          </el-form-item>
        </el-form>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import MyClassDetailHead from '@/views/teacher/MyClassDetailHead.vue'
import { getAssignClassMessageByClassId, getStudentMessageByClassId, modifyStudentScore } from '@/api/teacher/teacher'
export default {
  components: {
    MyClassDetailHead
  },
  created () {
    this.getCourseById()
    this.getStudentMessage()
  },
  data () {
    return {
      courseInfo: {}, // 课程信息，传递给当前页面的头组件
      studentMessage: [], // 存储学生数据，用于展示页面
      sendMessageForPage: {
        page: 1,
        pageSize: 6,
        classId: this.$route.query.id
      }, // 发送请求分页获取学生信息
      total: 7,
      dialogChooseStudentScoreVisible: false, // 输入学生成绩对话框
      score: null,
      studentId: null
    }
  },
  methods: {
    // 获取课程信息
    async getCourseById () {
      // 这里是得到MyClass传过来的课程id，然后调用获取课程信息
      // console.log(this.$route.query.id)
      const result = await getAssignClassMessageByClassId(this.$route.query.id)
      if (result.data.code === 1) {
        this.courseInfo = result.data.data
        if (this.courseInfo.classStatus === 0) {
          this.courseInfo.classStatus = '等待课程安排'
          this.courseInfo.tabType = 'warning'
        } else if (this.courseInfo.classStatus === 1) {
          this.courseInfo.classStatus = '待选'
          this.courseInfo.tabType = 'warning'
        } else if (this.courseInfo.classStatus === 2) {
          this.courseInfo.classStatus = '选课中'
          this.courseInfo.tabType = 'warning'
        } else if (this.courseInfo.classStatus === 3) {
          this.courseInfo.classStatus = '授课中'
          this.courseInfo.tabType = 'success'
        } else if (this.courseInfo.classStatus === 4) {
          this.courseInfo.classStatus = '已结课'
          this.courseInfo.tabType = 'danger'
        }
        // console.log(this.courseInfo)
      }
    },
    // 获取学生数据
    async getStudentMessage () {
      const result = await getStudentMessageByClassId(this.sendMessageForPage)
      // console.log(result)
      if (result.data.data === null) return
      this.studentMessage = result.data.data.records
      this.total = result.data.data.total
      this.studentMessage = result.data.data.records.map(ele => {
        ele.gender = ele.gender === 1 ? '男' : '女'
        ele.score = ele.score || null
        return ele
      })
    },
    // 处理页面大小的改变
    handleSizeChange (e) {
      // 给pageSize赋值
      this.sendMessageForPage.pageSize = e
      this.getStudentMessage()
    },
    // 处理当前页数的改变
    handleCurrentChange (e) {
      // 给page赋值
      this.sendMessageForPage.page = e
      this.studentMessage = [] // 清空旧数据
      this.getStudentMessage()
    },
    // 点击输入成绩
    changeScore (row) {
      this.studentId = row.studentId
      this.dialogChooseStudentScoreVisible = true
    },
    // 点击对话框的确定，发送请求，修改学生成绩
    modifyStudentScore () {
      modifyStudentScore(this.$route.query.id, this.studentId, this.score)
      this.dialogChooseStudentScoreVisible = false
      this.score = null
      this.getStudentMessage()
    }
  }
}
</script>

<style>

</style>
