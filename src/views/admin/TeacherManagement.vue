<template>
  <div>
    <div class="tableBar">
        <label style="margin-right: 5px">教师号：</label> <!-- style="width: 14%;padding: 10px" -->
        <el-input v-model="teacherPageInfo.username" placeholder="请输入教师号" style="width: 14%;padding: 10px"></el-input>

        <label style="margin-right: 5px">姓名：</label>
        <el-input v-model="teacherPageInfo.name" placeholder="请输入姓名" style="width: 14%;padding: 10px"></el-input>

        <label style="margin-right: 5px;">学院：</label>
          <el-select v-model="teacherPageInfo.academy" clearable placeholder="请选择">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value">
            </el-option>
          </el-select>

        <el-row style="margin-left: 80px">
            <el-button type="success" size="medium" @click="getTeacherMessage()">查询</el-button>
            <el-button type="primary" size="medium" @click="dialogAddTableVisible = true">+新增教师</el-button>
            <el-button type="danger" size="medium" @click="deleteTeacher()" :disabled = "selectStatus">批量删除</el-button>
        </el-row>
    </div>
    <!-- Table表格 展示数据 -->
    <!-- height: 70vh;指定高度！！！ -->
    <el-table :data="tableData" tooltip-effect="dark" class="tableBox" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="username" label="教师号" width="200"  show-overflow-tooltip/>
        <el-table-column prop="name" label="姓名" width="200" show-overflow-tooltip/>
        <el-table-column prop="academy" label="学院" width="200" show-overflow-tooltip/>
        <el-table-column prop="updateTime" label="最后操作时间" show-overflow-tooltip/>

        <el-table-column label="操作" show-overflow-tooltip>
          <!-- 使用slot-scope插槽来获取数据id，这是element ui提供的获取数据的方式 -->
          <template slot-scope="scope">
            <el-button type="info" icon="el-icon-edit" size="medium" style="background-color: #8c929a; color: #ffffff;border-color: #8c929a;"
            @click="getModifyTeacherMessage(scope.row)">修改</el-button>
            <el-button type="danger" icon="el-icon-delete" size="medium" @click="deleteOneTeacher(scope.row)">删除</el-button>
          </template>
        </el-table-column>

    </el-table>
    <!-- 分页 -->
    <el-pagination class="pageList"
    @size-change="handleSizeChange"
    @current-change="handleCurrentChange"
    :page-sizes="[10, 20, 30, 40]"
    :page-size="teacherPageInfo.pageSize"
    :current-page="teacherPageInfo.page"
    layout="total, sizes, prev, pager, next, jumper"
    :total="total">
    </el-pagination>

    <!-- 新增教师弹框 -->
    <el-dialog title="新增教师信息" :visible.sync="dialogAddTableVisible" style="width: 1200px;height: 900px;margin: 0 auto;">
      <el-form ref="addTeacherForm" :model="addTeacherForm" label-width="80px" :rules="rules">
        <el-form-item label="教师号" prop="username">
          <el-input v-model="addTeacherForm.username"></el-input>
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="addTeacherForm.name"></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="addTeacherForm.gender">
            <el-radio label="男"></el-radio>
            <el-radio label="女"></el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="学院" prop="academy">
          <el-select v-model="addTeacherForm.academy" clearable placeholder="请选择">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="addTeacher('addTeacherForm')">添加</el-button>
          <el-button @click="dialogAddTableVisible=false">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <!-- 修改教师弹框 -->
    <el-dialog title="修改教师信息" :visible.sync="dialogUpdateTableVisible" style="width: 1000px;height: 900px;margin: 0 auto;">
      <el-form ref="modifyTeacherForm" :model="modifyTeacherForm" label-width="80px" :rules="rules">
        <el-form-item label="姓名" prop="name">
          <el-input v-model="modifyTeacherForm.name"></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="modifyTeacherForm.gender">
            <el-radio label="男"></el-radio>
            <el-radio label="女"></el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="学院" prop="academy">
          <el-select v-model="modifyTeacherForm.academy" clearable placeholder="请选择">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="modifyTeacherMessage('modifyTeacherForm')">修改</el-button>
          <el-button @click="dialogUpdateTableVisible = false">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script> /*  */
import { getTeacherMessage, addTeacherMessage, modifyTeacherMessage, deleteTeacherMessage } from '@/api/admin/admin'
export default {
  name: 'TeacherManagement',
  created () {
    this.getTeacherMessage()
  },
  data () {
    return {
      teacherPageInfo: { // 教师分页查询的请求参数
        page: 1,
        pageSize: 10,
        username: '',
        name: '',
        academy: ''
      },
      total: 10, // 总数量
      tableData: [], // 分页查询返回的数据，用于展示在页面上
      options: [{
        value: '计算机学院',
        label: '计算机学院'
      }, {
        value: '数学学院',
        label: '数学学院'
      }, {
        value: '低空与制造学院',
        label: '低空与制造学院'
      }, {
        value: '轮机学院',
        label: '轮机学院'
      }, {
        value: '数字媒体学院',
        label: '数字媒体学院'
      }, {
        value: '体育学院',
        label: '体育学院'
      }, {
        value: '马克思学院',
        label: '马克思学院'
      }],
      addTeacherForm: {}, // 添加教师的请求参数
      dialogAddTableVisible: false, // 添加教师的表单是否显示
      dialogUpdateTableVisible: false, // 修改教师的表单是否显示
      modifyTeacherForm: {
        id: '',
        name: '',
        gender: '',
        academy: ''
      }, // 修改表单中的数据
      selectStatus: true, // 勾选了选框才能点击
      ids: [], // 发送删除请求
      rules: {
        username: [
          { required: true, message: '请输入学号', trigger: 'blur' },
          { min: 6, max: 6, message: '请输入6位的教师号', trigger: 'blur' }
        ],
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' }
        ],
        gender: [
          { required: true, message: '请输入选择性别', trigger: 'blur' }
        ],
        academy: [
          { required: true, message: '请输入选择学院', trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    // 分页查询教师信息
    async getTeacherMessage () {
      // console.log(this.teacherPageInfo)
      const result = await getTeacherMessage(this.teacherPageInfo)
      // console.log('结果', result.data.data)
      this.tableData = result.data.data.records
      this.total = result.data.data.total
    },
    // 页面展示数改变
    handleSizeChange (e) {
      console.log(e)
      this.teacherPageInfo.pageSize = e
      this.getTeacherMessage()
    },
    // 页码改变
    handleCurrentChange (e) {
      console.log(e)
      this.teacherPageInfo.page = e
      this.getTeacherMessage()
    },
    // 添加教师信息
    async addTeacher (formName) {
      this.$refs[formName].validate(async (valid) => {
        // 表单校验通过
        if (valid) {
          this.addTeacherForm.gender = this.addTeacherForm.gender === '男' ? 1 : 0
          // console.log(this.addTeacherForm)
          const result = await addTeacherMessage(this.addTeacherForm)
          if (result.data.code === 1) {
            this.dialogAddTableVisible = false
            this.$message({ type: 'success', message: '添加成功' })
            this.addTeacherForm = {} // 清空表单
            this.getTeacherMessage() // 重新获取教师信息
          } else {
            this.$message({ type: 'error', message: '添加成功' })
          }
        }
      })
    },
    // 回显数据，将数据回显到修改的表单中
    getModifyTeacherMessage (e) {
      // console.log(e)
      this.dialogUpdateTableVisible = true
      this.modifyTeacherForm.id = e.id
      this.modifyTeacherForm.name = e.name
      this.modifyTeacherForm.gender = e.gender === 1 ? '男' : '女'
      this.modifyTeacherForm.academy = e.academy
    },
    // 发送请求修改教师信息
    modifyTeacherMessage (formName) {
      this.$refs[formName].validate(async (valid) => {
        // 表单校验通过
        if (valid) {
          this.modifyTeacherForm.gender = this.modifyTeacherForm.gender === '男' ? 1 : 0
          const result = await modifyTeacherMessage(this.modifyTeacherForm)
          if (result.data.code === 1) {
            this.dialogUpdateTableVisible = false
            this.$message({ type: 'success', message: '修改成功' })
            // this.modifyTeacherForm = {} 这里不能将表单置为空，否则会出现表单只能修改一次的问题
            this.getTeacherMessage() // 重现渲染展示数据
          } else {
            this.$message({ type: 'error', message: '修改失败' })
          }
        }
      })
    },
    // 删除一个教师
    deleteOneTeacher (e) {
      // console.log(e)
      this.$confirm('确定要删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        const result = await deleteTeacherMessage(e.id)
        if (result.data.code === 1) {
          this.$message({ type: 'success', message: '删除成功' })
          this.getTeacherMessage()
        } else {
          this.$message({ type: 'error', message: '删除失败' })
        }
      }).catch(() => { // 取消删除
        this.$message({ type: 'info', message: '已取消删除' })
      })
    },
    // 选项框被点击
    handleSelectionChange (value) {
      // console.log(value)
      if (value.length > 0) {
        this.selectStatus = false
      } else {
        this.selectStatus = true
      }
      this.ids = []
      this.ids = value.map(ele => ele.id).join(',')
      // console.log(this.ids)
    },
    // 删除多个教师
    deleteTeacher () {
      this.$confirm('确定要删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        const result = await deleteTeacherMessage(this.ids)
        if (result.data.code === 1) {
          this.$message({ type: 'success', message: '删除成功' })
          this.getTeacherMessage()
        } else {
          this.$message({ type: 'error', message: '删除失败' })
        }
      }).catch(() => { // 取消删除
        this.$message({ type: 'info', message: '已取消删除' })
      })
    }
  }
}
</script>

<style lang="less" scope>
.tableBar {
  height: 100px;
  display: flex;
  align-items: center;   /* 让div中的组件居div容器的中间 */
    // .el-button {
    //     round: true;
    // }
}
.tableBox {   /* 表格CSS设置 */
  width: 100%;
  border: 1px solid #ebeef5; /* 设置表格边框 */
  border-bottom: 0;
  height: 71vh;

  /* 设置表头样式 */
  .el-table__header {
    th {
      background-color: #f5f7fa; /* 表头背景颜色 */
      color: #333; /* 表头文字颜色 */
      height: 30px; /* 表头高度 */
      line-height: 30px; /* 表头行高 */
    }
  }

  /* 设置表格内容行高 */
  .el-table__body {
    tr {
      height: 30px; /* 表格内容行高 */
      line-height: 30px; /* 表格内容行高 */
    }
  }
}
/* 分页样式 */
.pageList {
  text-align: center;
  margin-top: 10px;
}
/* 解决下拉框不对齐的问题 */
// .el-select-dropdown {
//   margin-top: -50px !important; /* !important 使其具有优先级 */
// }
</style>
