<!-- 登录之后进入到的页面框架 -->
<template>
  <div>
    <el-container>
      <el-header style="height: 10vh; border-bottom: 1px solid rgba(224, 220, 220, 0.096);">
        <Head></Head>
      </el-header>
      <el-container>
        <el-aside width="220px">
            <NavMenu></NavMenu>
        </el-aside>
        <el-container>
            <el-main>
                <!-- 二级路由 -->
                <router-view></router-view>
            </el-main>
        </el-container>
      </el-container>
    </el-container>
  </div>
</template>

<script>
import Head from '@/components/Head.vue'
import NavMenu from '@/components/NavMenu.vue'
export default {
  name: 'LayoutVue',
  components: {
    Head,
    NavMenu
  }
}
</script>

<style scope>
    .el-header {
      background-color: #545c64;
      color: white;
      text-align: center;
    }

    .el-aside {
      background-color: #545c64;
      color: #333;
      text-align: center;
      line-height: 200px;
      height: 90vh;
    }

    .el-main {
      background-color: #E9EEF3;
      color: #333;
      height: 90vh;
     }

    body > .el-container {
      margin-bottom: 40px;
    }
</style>
