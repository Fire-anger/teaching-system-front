<!-- 课程审批 管理员端 -->
<template>
  <div>
    <el-tabs v-model="activeName" @tab-click="handleClick">
      <el-tab-pane v-for="ele in tab" :label="ele.label" :name="ele.name" :key="ele.id">
        <div>
          <el-empty description="暂无数据" v-if="ApplicationData.length === 0"></el-empty>
          <!-- courseApplicationId是课程id -->
          <CheckClassItem @updateMessage="updateMessage" v-for="item in ApplicationData" :courseApplicationId="item.id"
          :isShowButton="isShowButton" :passStatus="item.passStatus" :key="item.id" v-else-if="ApplicationData.length > 0">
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

    </el-tabs>

  </div>
</template>

<script>
import { getAssignClass } from '@/api/admin/admin'
import CheckClassItem from '@/components/CheckClassItem.vue'
export default {
  components: {
    CheckClassItem
  },
  created () {
    this.sendRequestAssignClass(2)
  },
  data () {
    return {
      activeName: 'await', // 默认展示待审批的数据
      isShowButton: 'true', // 当点击数据时，是否出现通过和不通过的按钮(待审批就需要按钮，已审批就不需要，只需要展示一下数据)
      tab: [ // 标签数据
        {
          id: '1',
          label: '待审批',
          name: 'await'
        },
        {
          id: '2',
          label: '已审批',
          name: 'already'
        }
      ],
      ApplicationData: [] // 页面要展示的数据(后端传过来的)
    }
  },
  methods: {
    async handleClick (tab) {
      const name = tab.$options.propsData.name
      // console.log(name)
      if (name === 'await') { // 待审批
        this.sendRequestAssignClass(2)
      } else if (name === 'already') { // 已审批
        this.sendRequestAssignClass(3)
      }
    },
    // 将相同的代码抽离成函数
    async sendRequestAssignClass (num) {
      // const teacherName = getUserInfo().name
      const result = await getAssignClass(num)
      if (result.data.code === 1) {
        this.ApplicationData = result.data.data
        // console.log(this.ApplicationData)
        // 向每一个数组中都添加教师姓名
        // this.ApplicationData = this.ApplicationData.map(item => {
        //   item.teacherName = teacherName
        //   return item
        // })
      }
    },
    // 子组件修改了passStatus，需要重新获取数据渲染页面
    updateMessage () {
      this.sendRequestAssignClass(2)
    }
  }
}
</script>

<style scope>

</style>
