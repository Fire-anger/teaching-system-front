<template>
  <div>
    <div class="root" @click="openDialog()">
        <!-- 每一项 -->
        <div style="margin-left: 20px;">
            <el-avatar src="https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg"></el-avatar>
        </div>
        <div style="margin-left: 10px">
            <div class="userName-font">
              <slot name="username">用户名</slot> <!-- 如果父组件没有传过来username那么就用默认值用户名 -->
            </div>
            <div class="application-font">
                请求<slot name="operation"></slot>一门课程"<slot name="course">数据结构</slot>"
            </div>
        </div>
        <div class="right">
            <div class="date-font">
                <slot name="dateTime">2025-03-23 20:36:16</slot>
            </div>
            <div>
              <slot name="courseStatus">
                  <el-tag type="warning" size="mini" class="tag">待审批</el-tag>
              </slot>
            </div>
        </div>
    </div>
      <!-- 对话框 -->
      <el-dialog :visible.sync="dialogFormVisible">
          <!-- 分为课程审批的对话框和教师修改课程信息的对话框，暂时没开发 -->
          <el-descriptions title="详情" :column="2" border>
              <el-descriptions-item label="课程名称">{{ newData.name }}</el-descriptions-item>
              <el-descriptions-item label="教师">{{ newData.teacherName }}</el-descriptions-item>
              <el-descriptions-item label="学分">{{ newData.score }}</el-descriptions-item>
              <el-descriptions-item label="上课时间">{{ newData.classTime }}</el-descriptions-item>
              <el-descriptions-item label="上课地点">{{ newData.place }}</el-descriptions-item>
              <el-descriptions-item label="课程简介">{{ newData.description }}</el-descriptions-item>
          </el-descriptions>

          <!-- <el-descriptions title="修改前的数据" :column="2" border v-if="isShowButton === 'true'">
              <el-descriptions-item label="课程名称">{{ newData.name }}</el-descriptions-item>
              <el-descriptions-item label="教师">{{ newData.teacherName }}</el-descriptions-item>
              <el-descriptions-item label="学分">{{ newData.score }}</el-descriptions-item>
              <el-descriptions-item label="上课时间">{{ newData.classTime }}</el-descriptions-item>
              <el-descriptions-item label="上课地点">{{ newData.place }}</el-descriptions-item>
              <el-descriptions-item label="课程简介">{{ newData.description }}</el-descriptions-item>
          </el-descriptions> -->

          <!-- 是管理端且为待审批状态才有通过和不通过两个按钮 -->
          <div class="dialog-footer" v-if="isShowButton === 'true' && passStatus === 2">
            <el-button @click="changePassStatus(0)">不通过</el-button>
            <el-button @click="changePassStatus(1)" type="primary">通 过</el-button>
          </div>
      </el-dialog>
  </div>
</template>

<script>
import { getAssignClassMessageByClassId } from '@/api/teacher/teacher'
import { modifyPassStatusByClassId } from '@/api/admin/admin'
export default {
  props: {
    // 课程申请的id
    courseApplicationId: {
      type: Number
    },
    // 是否显示按钮
    isShowButton: {
      type: String
    },
    passStatus: {
      type: Number
    }
  },
  data () {
    return {
      // 用于判断是否展示对话框
      dialogFormVisible: false,
      newData: {} // 接收通过课程id获取的课程数据
    }
  },
  methods: {
    async openDialog () {
      // 这里的请求发送到后端的教师端了(管理端和教师端共用这个接口)
      const result = await getAssignClassMessageByClassId(this.courseApplicationId)
      // console.log(result)
      this.dialogFormVisible = true
      this.newData = result.data.data
    },
    // 通过或不通过  修改passStatus状态 通过为1 不通过为0
    async changePassStatus (passStatus) {
      const result = await modifyPassStatusByClassId(this.courseApplicationId, passStatus)
      if (result.data.code === 1) {
        this.$message({ type: 'success', message: '审批成功' })
        // 向父组件发送数据，调用对应函数获取数据渲染页面
        this.$emit('updateMessage')
        this.dialogFormVisible = false
      } else {
        this.$message({ type: 'success', message: '审批失败' })
        this.dialogFormVisible = false
      }
    }
  }
}
</script>

<style scope>
    .root {
        position: relative; /* relative */
        display: flex;
        margin-bottom: 12px;
        width: 100% !important;
        height: 80px;
        background-color: rgba(250, 249, 249, 0.978);
        border-radius: 7px;
        cursor: pointer;
    }
    .root > div {
        align-self: center;
    }
    /* 鼠标划到框上但不点击的样式 */
    .root:hover {
      position: relative;
      top: -2px;
      box-shadow: 2px 2px 20px 2px rgba(122, 122, 122, 0.932);
      transition: all 400ms;
   }
    .userName-font {
        font-size: small;
        color: rgba(0, 0, 0, 0.695);
        margin-bottom: 2%;
    }
    .application-font {
        font-size: medium;
        font-weight: 550;
        color: rgba(0, 0, 0, 0.77);
    }
    .right {
        position: absolute;
        right: 20px;
        text-align: right;
        right: 26px;
    }
    .tag {
        text-align: right;
        margin-bottom: 26%;
    }
    .date-font {
        font-size:x-small;
        color: rgba(0, 0, 0, 0.626);
    }
    .dialog-footer {
      text-align: right;
      padding-top: 10px;
    }
</style>
