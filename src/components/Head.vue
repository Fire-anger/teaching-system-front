<template>
  <div class="header">
        <div class="left">
            <!-- <img src="../assets/logo.png" alt="logo"> -->
            <i class="el-icon-office-building" style="font-size: 30px;padding: 5px"></i>
            <span style="font-size: 30px">教 学 管 理 系 统</span>
        </div>
        <div class="right">
            <span style="font-size: 18px;">{{ userInfo.name }}</span>
            <el-dropdown :hide-on-click="false" class="el-dropdown-link" style="margin-left: 14px;">
                <el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"></el-avatar>
                <span class="el-dropdown-link">
                    <i class="el-icon-arrow-down el-icon--right"></i>
                </span>
                <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item><div @click="open()">修改密码</div></el-dropdown-item>
                    <el-dropdown-item><div @click="logOut()">退出登录</div></el-dropdown-item>
                </el-dropdown-menu>
            </el-dropdown>
        </div>

        <el-dialog title="修改密码" :visible.sync="dialogFormAddVisible" style="width: 60%; margin: 0 auto;">
            <el-form :model="form" size="small">
                <el-form-item label="新密码：" label-width="100px">
                <el-input v-model="form.password" autocomplete="off"  style="width: 250px;"></el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormEditionVisible = false">取 消</el-button>
                <el-button type="primary" @click="modifyPassword()">确 定</el-button>
            </div>
        </el-dialog>
  </div>
</template>

<script>
import { removeUserLoginToken, removeUserInfo, getUserInfo } from '@/utils/storage'
import { modifyPassword } from '@/api/user/user'
export default {
  name: 'HeadVue',
  created () {
    this.getUserInfo()
  },
  data () {
    return {
      userInfo: {}, // 获取登录信息展示在页面eg：name
      dialogFormAddVisible: false,
      form: { // 发送修改密码请求的参数
        username: '',
        password: '',
        identify: 0
      }
    }
  },
  methods: {
    getUserInfo () {
      this.userInfo = getUserInfo()
      this.form = getUserInfo()
    },
    open () {
      this.dialogFormAddVisible = true
    },
    // 退出登录
    logOut () {
      this.$confirm('您确定退出吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        removeUserInfo()
        removeUserLoginToken()
        this.$router.push('/login')
        this.$message({ type: 'success', message: '已成功退出' })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消退出'
        })
      })
    },
    // 修改密码
    async modifyPassword () {
      const result = await modifyPassword(this.form)
      if (result.data.code) {
        this.$message({ type: 'success', message: '修改成功' })
        this.dialogFormAddVisible = false
      } else {
        this.$message({ type: 'error', message: '修改失败' })
      }
    }
  }
}
</script>

<style scoped>
    .header {
        position: relative;
        display: flex;
        width: 100%;
        height: 100%;
        user-select: none;
    }
    .left {
        position: absolute;
        left: 0;
        align-self: center;
        height: 46%;
        font-size: large;
    }
    .left > img {
        height: 100%;
        margin-right: 20px;
    }

    .right {
        position: absolute;
        right: 0;
        align-self: center;
        width: 200px;
        height: 54%;
        user-select: none;
        font-size: 12px;
    }

    .el-dropdown-link {
        margin-left: 4px;
        cursor: pointer;
        color: #d4d8dc;
    }

</style>
