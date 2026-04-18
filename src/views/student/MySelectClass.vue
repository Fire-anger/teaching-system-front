<!--学生端 我的选课-->
<template>
  <div>
    <el-table :data="tableData" tooltip-effect="dark" class="tableBox" stripe >
      <el-table-column prop="className" label="课程名称"/>

      <el-table-column
        prop="score"
        label="成绩"
        show-overflow-tooltip
      />
      <el-table-column
        prop="enterTime"
        label="入课时间"
        show-overflow-tooltip
      />
      <el-table-column
        prop="exitTime"
        label="结课时间"
        show-overflow-tooltip
      />

      <el-table-column label="课程状态" show-overflow-tooltip>
        <template slot-scope="scope">
          <el-tag v-if="scope.row.status === 1" type="warning" size="mini" style="float: left; margin-top: 3px;">
              授课中
          </el-tag>
          <el-tag v-else type="danger" size="mini" style="float: left; margin-top: 3px;">
              已结课
          </el-tag>
        </template>
      </el-table-column>

      <el-table-column label="操作" show-overflow-tooltip>
        <template slot-scope="scope">
        <el-button type="primary" icon="el-icon-view" size="medium" @click="checkClassMessage(scope.row)">查看课程详细信息</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      class="pageList"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :page-sizes="[10, 20, 30, 40]"
      :page-size="pageSendInfo.pageSize"
      :current-page="pageSendInfo.page"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total">
    </el-pagination>

    <!-- 查看课程详细信息对话框 -->
    <el-dialog title="课程详细信息" :visible.sync="showClassDetailDialog">
        <el-descriptions class="margin-top" :column="3" border>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-chat-square"></i>
              课程名称
            </template>
            {{ classDetailForm.className }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-user"></i>
              教师名称
            </template>
            {{ classDetailForm.teacherName }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-office-building"></i>
              教师所属学院
            </template>
            {{ classDetailForm.academy }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-time"></i>
              上课时间
            </template>
            {{ classDetailForm.classTime }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-school"></i>
              上课地点
            </template>
            {{ classDetailForm.place }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-medal"></i>
              学分
            </template>
            {{ classDetailForm.score }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-chat-line-square"></i>
              课程描述
            </template>
            {{ classDetailForm.description }}
          </el-descriptions-item>
        </el-descriptions>
    </el-dialog>

  </div>
</template>

<script>
import { getChosenClassByStudentIdPage, getClassDetailMessage } from '@/api/student/student'
import { getUserInfo } from '@/utils/storage'
export default {
  created () {
    this.userInfo = getUserInfo()
    this.getTableData()
  },
  data () {
    return {
      userInfo: {},
      pageSendInfo: {
        page: 1,
        pageSize: 10,
        studentId: null
      }, // 用于发送请求获取数据
      tableData: [], // 用于展示表格中的数据
      total: 10,
      classDetailForm: {}, // 用于查看课程详细信息
      showClassDetailDialog: false // 展示课程详细信息对话框是否显示
    }
  },
  methods: {
    async getTableData () {
      this.pageSendInfo.studentId = this.userInfo.identifyId
      const result = await getChosenClassByStudentIdPage(this.pageSendInfo)
      if (result.data.code === 1) {
        // console.log(result)
        this.tableData = result.data.data.records
        this.total = result.data.data.total
        console.log(this.tableData)
      }
    },
    // 处理页面大小的改变
    handleSizeChange (e) {
      // 给pageSize赋值
      this.queryStudentParam.pageSize = e
      // console.log('当前页码', e)
    },
    // 处理当前页数的改变
    handleCurrentChange (e) {
      // 给page赋值
      this.queryStudentParam.page = e
      // console.log('当前页的总记录数', e)
    },
    // 查看课程信息
    async checkClassMessage (row) {
      const result = await getClassDetailMessage(row.classId)
      this.classDetailForm = result.data.data
      this.showClassDetailDialog = true
      // console.log(this.classDetailForm)
    }
  }
}
</script>

<style lang="less" scope>
/* 分页样式 */
.pageList {
  text-align: center;
  margin-top: 10px;
}
</style>
