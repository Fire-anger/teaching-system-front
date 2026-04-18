<template>
  <div>
    <!-- <el-row style="">
      <el-col :span="12"> -->
        <el-menu
          background-color="#545c64"
          text-color="#fff"
          active-text-color="#ffd04b"
          style="width: 200px">

            <el-menu-item index="0" @click="() => $router.push('/home')">
              <i class="el-icon-menu"></i>
              <span slot="title">首页</span>
            </el-menu-item>

           <el-submenu index="1" v-if="userInfo.identify === 1"> <!-- v-if="userInfo.identify === '1'" -->
            <template slot="title">
              <i class="el-icon-user-solid"></i>
              <span>人员管理</span>
            </template>
            <el-menu-item-group>
                <el-menu-item index="1-1" @click="() => $router.push('/admin/studentManagement')">学生管理</el-menu-item>
                <el-menu-item index="1-2" @click="() => $router.push('/admin/teacherManagement')">教师管理</el-menu-item>
            </el-menu-item-group>
          </el-submenu>

          <!-- 管理员端 -->  <!-- v-if="userInfo.identify === '1'" -->
          <el-menu-item index="2" @click="() => $router.push('/admin/checkClass')" v-if="userInfo.identify === 1"> <!--  加上disable就不能点击了 -->
            <i class="el-icon-document"></i>
            <span slot="title">课程审批</span>
          </el-menu-item> <!-- v-if="userInfo.identify === '1'" -->
          <el-menu-item index="3" @click="() => $router.push('/admin/classManagement')" v-if="userInfo.identify === 1">
            <i class="el-icon-s-finance"></i>
            <span slot="title">教学安排</span>
          </el-menu-item>

          <!-- 教师端 -->  <!-- v-if="userInfo.identify === '2'" -->
          <el-menu-item index="4" @click="() => $router.push('/teacher/assignClass')" v-if="userInfo.identify === 2">
            <i class="el-icon-office-building"></i>
            <span slot="title">课程申请</span>
          </el-menu-item> <!-- v-if="userInfo.identify === '2'" -->
          <el-menu-item index="5" @click="() => $router.push('/teacher/myClass')" v-if="userInfo.identify === 2">
            <i class="el-icon-notebook-1"></i>
            <span slot="title">我的课程</span>
          </el-menu-item>

          <!-- 学生端 -->
          <el-menu-item index="6" @click="() => $router.push('/student/selectCenter')" v-if="userInfo.identify === 3">
            <i class="el-icon-thumb"></i>
            <span slot="title">选课中心</span>
          </el-menu-item>
          <el-menu-item index="7" @click="() => $router.push('/student/mySelectClass')" v-if="userInfo.identify === 3">
            <i class="el-icon-notebook-1"></i>
            <span slot="title">我的选课</span>
          </el-menu-item>
        </el-menu>
      <!-- </el-col>
    </el-row> -->
  </div>
</template>

<script>
import { getUserInfo } from '@/utils/storage'
export default {
  data () {
    return {
      userInfo: []
    }
  },
  created () {
    this.getUserInfo()
  },
  methods: {
    // 获取本地存储的用户登录信息
    getUserInfo () {
      this.userInfo = getUserInfo()
    }
  }
}
</script>

<style scope>

</style>
