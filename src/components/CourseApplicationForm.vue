<!-- 课程申请表单 教师端 -->
<template>
  <div class="assignClassForm">
    <el-form ref="form" :rules="rules" :model="form" label-width="100px">
      <el-form-item label="课程名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入课程名称" />
      </el-form-item>
      <el-form-item label="课程学分" prop="score">
        <el-select v-model="form.score" placeholder="请选择课程学分" style="width: 100%">
          <el-option v-for="item in credits" :label="item" :value="item" :key="item" />
        </el-select>
      </el-form-item>
      <el-form-item label="课程简介" prop="description">
        <el-input type="textarea" v-model="form.description" placeholder="请输入课程简介" />
      </el-form-item>
      <el-form-item style="text-align: center;">
          <el-button type="primary" @click="onSubmit('form')" style="width: 140px; position: relative;right: 20px;">提 交</el-button>
          <!-- <el-button>保 存</el-button> -->
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { getUserInfo } from '@/utils/storage'
import { assignClass } from '@/api/teacher/teacher'
export default {

  data () {
    return {
      // 可以取的学分
      credits: [1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.0],
      form: {
        name: '',
        score: '',
        description: '',
        teacherId: ''
      },
      rules: {
        name: [
          { required: true, message: '请输入课程名称', trigger: 'blur' }
        ],
        score: [
          { required: true, message: '请输入课程学分', trigger: 'blur' }
        ],
        description: [
          { min: 0, max: 60, message: '字数在60个字符以内', trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    // 课程申请
    onSubmit (formName) {
      const userInfo = getUserInfo()
      this.form.teacherId = userInfo.identifyId
      // console.log(this.form)
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          const result = await assignClass(this.form)
          if (result.data.code === 1) {
            this.$message({ type: 'success', message: '申请成功' })
            this.form = {}
          } else {
            this.$message({ type: 'error', message: '申请失败' })
          }
        } else {
          this.$message({ type: 'error', message: '请按照要求输入内容' })
        }
      })
    }
  }
}
</script>

<style scope>
  .assignClassForm {
    width: 60vh;
  }
</style>
