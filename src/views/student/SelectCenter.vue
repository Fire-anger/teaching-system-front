<!--学生端 选课中心-->
<template>
  <div>
    <el-empty description="当前时间不在选课时间段内" v-if="this.startOrStop.choiceOrCancel === false"></el-empty>
    <div v-else-if="this.startOrStop.choiceOrCancel">
      <div class="notification">
          请在 {{startOrStop.endTime}} 之前完成选课哦~
      </div>
      <div style="padding: 0 50px;margin-bottom: 5px">
        <label style="margin-right: 3px;margin-left: 20px;">课程：</label>
        <el-input v-model="sendDataForRequest.className" placeholder="请入课程名称" style="width: 20%;padding: 10px"></el-input>
        <label style="margin-right: 3px;margin-left: 50px;">教师：</label>
        <el-input v-model="sendDataForRequest.teacherName" placeholder="请输入教师姓名" style="width: 20%;padding: 10px"></el-input>
        <span style="margin-left: 200px;">
            <el-button type="warning"  size="medium" @click="getTableData">查询</el-button>
            <el-button type="danger" :disabled="chooseMoreClassStatus" size="medium" @click="getTableData">批量选课</el-button>
        </span>
      </div>
      <el-table :data="tableData" tooltip-effect="dark" class="tableBox" @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55" />
          <el-table-column prop="name" label="课程名称" show-overflow-tooltip>
            <!-- <template slot-scope="scope">{{ scope.row.date }}</template> -->
          </el-table-column>
          <el-table-column prop="teacherName" label="教师"  />
          <el-table-column prop="score" label="学分"  show-overflow-tooltip/>
          <el-table-column prop="place" label="上课地点" show-overflow-tooltip/>
          <el-table-column prop="classTime" label="上课时间"  show-overflow-tooltip />
          <el-table-column label="操作" width="300px" show-overflow-tooltip>
            <template slot-scope="scope"> <!-- 利用slot-scope="scope"获取当前行的数据 -->
              <!-- 当选择了该课程，selectStatus设置成disabled不可点击 -->
              <el-button type="primary" icon="el-icon-edit" size="small" @click="checkTeacherMessage(scope.row)">查看教师信息</el-button>

              <el-button type="danger" v-if="scope.row.buttonFlag" icon="el-icon-edit" size="small" @click="chooseClass(scope.row)">选课</el-button>
              <el-button type="info" v-else icon="el-icon-close" size="small" @click="chooseClass(scope.row)">取消</el-button>
            </template>
          </el-table-column>
      </el-table>
      <!-- 分页 -->
      <el-pagination class="pageList"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :page-sizes="[10, 20, 30, 40]"
      :page-size="sendDataForRequest.pageSize"
      :current-page="sendDataForRequest.page"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      style="text-align: center">
      </el-pagination>
    </div>

      <el-dialog title="教师信息" :visible.sync="dialogTeacherMessageVisible" style="text-align: center;font-weight: bold;">
        <el-descriptions class="margin-top" :column="2" border>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-user"></i>
              教师姓名
            </template>
            {{ teacherMessageForm.name }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-view"></i>
              性别
            </template>
            {{ teacherMessageForm.gender }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-chat-line-square"></i>
              教师号
            </template>
            {{ teacherMessageForm.username }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-office-building"></i>
              所属学院
            </template>
            {{ teacherMessageForm.academy }}
          </el-descriptions-item>
        </el-descriptions>
      </el-dialog>
  </div>
</template>

<script>
import { getChoiceClassMessage } from '@/api/admin/admin.js'
import { getUserInfo } from '@/utils/storage'
import { getClassByClassStatus, getTeacherMessageByTeacherId, addStudentIntoClass, existOrNot, deleteClassStudent } from '@/api/student/student.js'
export default {
  created () {
    this.startOrStop = getChoiceClassMessage()
    this.userInfo = getUserInfo()
    this.getTableData()
  },
  data () {
    return {
      sendDataForRequest: {
        page: 1,
        pageSize: 10,
        className: '',
        teacherName: '',
        classStatus: 2 // 课程状态为可选的(2)
      }, // 发送请求获取课程状态为待选
      total: 10,
      userInfo: {}, // 登录用户信息
      startOrStop: {}, // 选课状态
      tableData: [], // 课程信息
      dialogTeacherMessageVisible: false, // 展示教师信息的对话框
      teacherMessageForm: {}, // 教师信息
      chooseMoreClassStatus: true, // 是否禁用"批量选课"按钮
      classStudentInfo: {
        classId: null,
        studentId: null,
        className: '',
        studentName: ''
      }, // 用于发送请求添加到课程学生关联表中
      classStudentIds: [], // 待选状态课程的id和学生id的集合，里面的元素是一个对象
      classStudentButtonStatus: [] // 用于存储后端返回的判断该课程id和学生id组合是否有数据，布尔值
    }
  },
  methods: {
    // 点击复选框
    handleSelectionChange (e) {
      console.log(e.length)
      if (e.length > 0) {
        this.chooseMoreClassStatus = false
      } else {
        this.chooseMoreClassStatus = true
      }
    },
    // 点击查询按钮  获取课程信息
    async getTableData () {
      // console.log(this.sendDataForRequest)
      // 获取课程状态为1的课程，并存储起来，用于渲染页面
      const result = await getClassByClassStatus(this.sendDataForRequest)
      if (result.data.code === 1) {
        this.tableData = result.data.data.records
        this.total = result.data.data.total

        // 收集课程id，并和学生id组合成一个对象，通过数组的方式传递到后端
        this.classStudentIds = this.tableData.map(ele => ({
          classId: ele.id,
          studentId: this.userInfo.identifyId
        }))

        // 得到后端的数据并存储到classStudentButtonStatus，用于渲染按钮的样式
        const result1 = await existOrNot(this.classStudentIds)
        this.classStudentButtonStatus = result1.data.data

        // 将classStudentButtonStatus得到的数据组合到tableDate，用于页面渲染
        this.tableDate = this.tableData.map((ele, index) => {
          ele.buttonFlag = this.classStudentButtonStatus[index]
          return ele
        })
        // console.log('aaa', this.tableData)
        // 强制重新渲染
        this.$forceUpdate()
      }
    },
    // 每页展示数
    handleSizeChange (e) {
      this.sendDataForRequest.pageSize = e
      this.getTableData()
    },
    // 页码
    handleCurrentChange (e) {
      this.sendDataForRequest.page = e
      this.getTableData()
    },
    // 查看教师信息
    async checkTeacherMessage (row) {
      // console.log(row)
      const result = await getTeacherMessageByTeacherId(row.teacherId)
      this.teacherMessageForm = result.data.data
      this.teacherMessageForm.gender = this.teacherMessageForm.gender === 1 ? '男' : '女'
      this.dialogTeacherMessageVisible = true
    },
    // 选课
    chooseClass (row) {
      const text = row.buttonFlag === true ? '选择' : '取消选择'
      this.$confirm(`确定要${text}当前课程吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => { // 点击确定
        if (row.buttonFlag) { // 此时是选择这个课程
          // console.log(row)
          this.classStudentInfo.classId = row.id
          this.classStudentInfo.studentId = this.userInfo.identifyId
          this.classStudentInfo.className = row.name
          this.classStudentInfo.studentName = this.userInfo.name
          // 发送请求，添加当前课程id和学生id对应的数据
          const result = await addStudentIntoClass(this.classStudentInfo)
          if (result.data.code === 1) {
            this.$message({ type: 'success', message: '选择成功！' })
            this.getTableData()
          }
        } else { // 此时是取消选择这个课程
        // 发送请求，删除当前课程id和学生id对应的数据
          const result = await deleteClassStudent(row.id, this.userInfo.identifyId)
          if (result.data.code === 1) {
            this.$message({ type: 'success', message: '取消选课成功！' })
            // 重新渲染
            this.getTableData()
          }
        }
      }).catch(() => { // 点击取消
        // console.log(this.userInfo)
        // console.log(this.classStudentIds)
        this.$message({ type: 'info', message: '已取消修改' })
      })
    }
    // 批量选课
  }
}
</script>

<style scope>
/* 定义通知框的样式 */
.notification {
  padding: 10px 20px; /* 内边距 */
  margin: 10px 0; /* 外边距 */
  background-color: #f8d7da; /* 背景颜色 */
  border: 1px solid #f5c6cb; /* 边框 */
  border-radius: 5px; /* 圆角 */
  color: #721c24; /* 文字颜色 */
  font-size: 18px; /* 字体大小 */
  text-align: center; /* 文字居中 */
  font-weight: bold; /* 加粗 */
}

/* 鼠标悬停时的样式 */
/* .notification:hover {
  background-color: #f5c6cb;  悬停时的背景颜色
  cursor: pointer;  鼠标指针样式
}
*/
</style>
