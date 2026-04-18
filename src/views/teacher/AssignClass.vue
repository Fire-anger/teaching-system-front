<!-- 课程申请  教师端 -->
<template>
  <div>  <!-- 默认展示哪个标签v-model="activeName" -->
    <el-tabs v-model="activeName" @tab-click="handleClick">
      <el-tab-pane v-for="ele in tab" :label="ele.label" :name="ele.name" :key="ele.id">
        <div class="container">
          <el-empty description="暂无数据" v-if="ApplicationData.length === 0"></el-empty>
          <!-- courseApplicationId是课程id -->
          <CheckClassItem v-for="item in ApplicationData" :courseApplicationId="item.id"
          isShowButton="false" :passStatus="item.passStatus" :key="item.id" v-else-if="ApplicationData.length > 0">
          <template slot="username">{{ item.teacherName }}</template>
          <template slot="operation">新增</template> <!-- {{ item.operationName }} -->
          <template slot="course">{{ item.name }}</template>
          <template slot="dateTime">{{ item.updateTime }}</template>

          <template slot="courseStatus">
            <el-tag type="danger" size="mini" class="tag" v-if="item.passStatus === 0">未通过</el-tag>
            <el-tag type="success" size="mini" class="tag" v-if="item.passStatus === 1">已通过</el-tag>
            <el-tag type="warning" size="mini" class="tag" v-if="item.passStatus === 2">待审批</el-tag>
          </template>
          </CheckClassItem>
        </div>
      </el-tab-pane>

      <!-- 课程申请表单 -->
      <el-tab-pane>
        <span slot="label"><i class="el-icon-edit-outline"></i> 申 请</span>
        <CourseApplicationForm></CourseApplicationForm>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import { getUserInfo } from '@/utils/storage'
import { getAssignClassMessage } from '@/api/teacher/teacher'
import CheckClassItem from '@/components/CheckClassItem.vue'
import CourseApplicationForm from '@/components/CourseApplicationForm.vue'
export default {
  components: {
    CheckClassItem,
    CourseApplicationForm
  },
  created () {
    this.sendRequestAssignClass(4)
  },
  data () {
    return {
      activeName: 'all', // 默认展示待审批的数据
      tab: [ // 标签数据
        {
          id: '1',
          label: '全部',
          name: 'all'
        },
        {
          id: '2',
          label: '待审批',
          name: 'await'
        },
        {
          id: '3',
          label: '已通过',
          name: 'pass'
        },
        {
          id: '4',
          label: '未通过',
          name: 'no-pass'
        }
      ],
      ApplicationData: [] // 申请记录
    }
  },
  methods: {
    async handleClick (tab) {
      // 获取点击的标签
      const name = tab.$options.propsData.name
      this.ApplicationData = []
      if (name === 'all') {
        this.sendRequestAssignClass(4)
      } else if (name === 'await') { // 待审批
        this.sendRequestAssignClass(2)
      } else if (name === 'pass') { // 已通过
        this.sendRequestAssignClass(1)
      } else if (name === 'no-pass') { // 未通过
        this.sendRequestAssignClass(0)
      }
    },
    // 将相同的代码抽离成函数
    async sendRequestAssignClass (num) {
      const UserInfo = getUserInfo()
      const teacherId = UserInfo.identifyId // 发送请求所需的参数
      // const teacherName = UserInfo.name
      // console.log(teacherId)
      const result = await getAssignClassMessage(teacherId, num)
      console.log(result)
      if (result.data.code === 1) {
        this.ApplicationData = result.data.data
        // 在每一个数组中都添加教师姓名
        // this.ApplicationData = this.ApplicationData.map(item => {
        //   item.teacherName = teacherName
        //   return item
        // })
      }
    }
  }
}
</script>

<style scope>
  .container {
      overflow-y: auto;
      height: 76vh;
      width: 100%;
  }
</style>
