<template>
  <div class="back">
    <div>
        <div class="block">
          <h1>教 学 管 理 系 统</h1>
          <el-form status-icon label-width="60px" ref="form">
              <el-form-item label="账号" prop="username">
                <el-input type="text" v-model="form.username" autocomplete="off" size="small"></el-input>
              </el-form-item>
              <el-form-item label="密码" prop="password">
                <el-input type="password" v-model="form.password" autocomplete="off" size="small"></el-input>
              </el-form-item>
              <el-form-item label="身份" prop="identify">
                <el-radio  v-model="form.identify" label=1>管理员</el-radio>
                <el-radio  v-model="form.identify" label=2>教师</el-radio>
                <el-radio  v-model="form.identify" label=3>学生</el-radio>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" size="small" style="width: 120px;" @click="submit()" :loading="loading">登录</el-button>
              </el-form-item>
          </el-form>
        </div>
    </div>
  </div>
</template>

<script>
import { login } from '@/api/user/user'
import { saveUserLoginToken, saveUserInfo } from '@/utils/storage'
export default {
  name: 'LoginVue',
  data () {
    return {
      form: {
        username: '',
        password: '',
        identify: ''
      },
      loading: false
    }
  },
  methods: {
    async submit () {
      this.loading = true
      const result = await login(this.form)
      // console.log(result.data)
      if (result.data.code === 1) {
        await this.saveInfo(result.data.data)
        this.loading = false
        this.$message({ type: 'success', message: '登录成功' })
        this.$nextTick(() => { this.$router.push('/home') })
      } else {
        this.loading = false
        this.$message({ type: 'error', message: '账号或密码错误' })
      }
    },
    // 保存用户登录信息和json到本地存储
    async saveInfo (data) {
      saveUserLoginToken(data.token)
      saveUserInfo(data)
    }
  }
}
</script>

<style scope>
.back {
    user-select: none;
    position: relative;
    width: 100%;
    height: 100vh;
    text-align: center;
    background-image: url('@/assets/preview31.jpg');
    /* background-size: cover;
    background-position: center; */
}
.back > div {
    position: absolute;
    top: 42%;
    left: 50%;
    transform: translate(-50%,-50%);
    width: 40%;
    height: 40%;
    position: fixed;
}
h1 {
    color: #0c0c0c;
    opacity: 0.8;
    margin-bottom: 2%;
}
.block {
    margin:0 auto;
    padding: 4% 10%;
    width: 70%;
    background-color:  rgba(255, 255, 255,0.8);
    border-radius: 8px;
    box-shadow: 2px 2px 4px 3px #4d4d4875;
}
</style>
