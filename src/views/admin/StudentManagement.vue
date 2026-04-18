<template>
  <div style="text-align: center;">
    <!-- <div class="tableBar" style="padding: 3px"> -->
      <label>学号：</label>
      <!-- style="margin-right: 3px" -->
      <el-input
        v-model="queryStudentParam.username"
        placeholder="请输入学号"
        style="width: 14%; padding: 10px"
      ></el-input>

      <label>姓名：</label>
      <!-- style="margin-right: 3px" -->
      <el-input
        v-model="queryStudentParam.name"
        placeholder="请输入姓名"
        style="width: 14%; padding: 10px"
      ></el-input>

      <label>专业：</label>
      <!-- style="margin-right: 3px" -->
      <el-input
        v-model="queryStudentParam.major"
        placeholder="请输入专业"
        style="width: 14%; padding: 10px"
      ></el-input>

      <label>班级：</label>
      <!-- style="margin-right: 3px" -->
      <el-input
        v-model="queryStudentParam.classNumber"
        placeholder="请输入班级"
        style="width: 14%; padding: 10px"
      ></el-input>
      <!-- <el-row style="margin-left: 30px"> -->
      <span>
        <el-button type="success" size="medium" @click="getStudentMessage()">查询</el-button>
        <el-button type="primary" size="medium" @click="dialogTableVisible = true">+新增学生</el-button>
        <el-button type="danger" size="medium" @click="deleteStudent()" :disabled = "selectStatus">批量删除</el-button>
      </span>

      <!-- </el-row> -->
    <!-- </div> -->
    <!-- Table表格 展示数据 -->
    <!-- height: 70vh;指定高度！！！ -->
    <el-table :data="tableData" tooltip-effect="dark" class="tableBox" stripe @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" />
      <el-table-column prop="username" label="学号" show-overflow-tooltip
        ><!-- width="100" -->
        <!-- <template slot-scope="scope">{{ scope.row.date }}</template> -->
      </el-table-column>
      <el-table-column prop="name" label="姓名" width="150" />

      <el-table-column
        prop="major"
        label="专业"
        width="220"
        show-overflow-tooltip
      />
      <el-table-column
        prop="classNumber"
        label="班级"
        width="220"
        show-overflow-tooltip
      />
      <el-table-column
        prop="updateTime"
        label="最后操作时间"
        show-overflow-tooltip
      />
      <el-table-column label="操作" show-overflow-tooltip>
        <!-- 使用slot-scope插槽来获取数据id，这是element ui提供的获取数据的方式 -->
        <template slot-scope="scope">
        <el-button type="primary" icon="el-icon-edit" size="medium" style="background-color: #8c929a;color: #ffffff;border-color: #8c929a;"
        @click="getModifyStudentMessage(scope.row)">修改</el-button>
        <el-button type="danger" icon="el-icon-delete" size="medium" @click="deleteOneStudent(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <el-pagination
      class="pageList"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :page-sizes="[10, 20, 30, 40]"
      :page-size="queryStudentParam.pageSize"
      :current-page="queryStudentParam.page"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total">
    </el-pagination>

    <!-- 新增学生弹框 -->
    <el-dialog title="新增学生信息" :visible.sync="dialogTableVisible" style="width: 1200px;height: 900px;margin: 0 auto;">
      <el-form ref="addStudentForm" :model="addStudentForm" label-width="80px" :rules="rules">
        <el-form-item label="学号" prop="username">
          <el-input v-model="addStudentForm.username"></el-input>
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="addStudentForm.name"></el-input>
        </el-form-item>
        <el-form-item label="专业" prop="major">
          <el-input v-model="addStudentForm.major"></el-input>
        </el-form-item>
        <el-form-item label="班级" prop="classNumber">
          <el-input v-model="addStudentForm.classNumber"></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="addStudentForm.gender">
            <el-radio label="男"></el-radio>
            <el-radio label="女"></el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="addStudent('addStudentForm')">添加</el-button>
          <el-button @click="dialogTableVisible=false">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <!-- 修改学生信息弹框 -->
    <el-dialog title="修改学生信息" :visible.sync="dialogTableVisibleUpdate" style="width: 1200px;height: 900px;margin: 0 auto;">
      <el-form ref="modifyStudentForm" :model="modifyStudentForm" label-width="80px" :rules="rules">
        <el-form-item label="姓名" prop="name">
          <el-input v-model="modifyStudentForm.name"></el-input>
        </el-form-item>
        <el-form-item label="专业" prop="major">
          <el-input v-model="modifyStudentForm.major"></el-input>
        </el-form-item>
        <el-form-item label="班级" prop="classNumber">
          <el-input v-model="modifyStudentForm.classNumber"></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="modifyStudentForm.gender">
            <el-radio label="男"></el-radio>
            <el-radio label="女"></el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="modifyStudentMessage('modifyStudentForm')">修改</el-button>
          <el-button @click="dialogTableVisibleUpdate = false">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script> /*  */
import { getStudentMessage, addStudentMessage, modifyStudentMessage, deleteStudentMessage } from '@/api/admin/admin'
export default {
  name: 'StudentManagement',
  created () {
    this.getStudentMessage()
  },
  data () {
    return {
      // 传参
      queryStudentParam: {
        // 当前页码
        page: 1,
        // 当前页的总记录数
        pageSize: 10,
        username: '',
        name: '',
        major: '',
        classNumber: ''
      },
      total: 10, // 接收总记录数
      tableData: [], // 接收返回的数据
      dialogTableVisible: false, // 新增学生的对话框是否显示
      addStudentForm: { // 添加学生的信息
        username: '',
        name: '',
        gender: '',
        classNumber: '',
        major: ''
      },
      // 修改学生信息对话框
      dialogTableVisibleUpdate: false,
      modifyStudentForm: { // 修改学生信息的请求数据
        id: '',
        name: '',
        major: '',
        classNumber: '',
        gender: ''
      }, // 修改学生信息的回显信息
      ids: [], // 删除学生信息传递给后端的数据
      selectStatus: true,
      rules: {
        username: [
          { required: true, message: '请输入学号', trigger: 'blur' },
          { min: 12, max: 12, message: '请输入12位的学号', trigger: 'blur' }
        ],
        classNumber: [
          { required: true, message: '请输入班级', trigger: 'blur' },
          { min: 3, max: 5, message: '形如"231"的数字字符串，表示年级班级', trigger: 'blur' }
        ],
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' }
        ],
        major: [
          { required: true, message: '请输入专业', trigger: 'blur' }
        ],
        gender: [
          { required: true, message: '请输入选择性别', trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    async getStudentMessage () {
      const result = await getStudentMessage(this.queryStudentParam)
      console.log(result.data)
      this.tableData = result.data.data.records
      this.total = result.data.data.total
    },
    // 处理页面大小的改变
    handleSizeChange (e) {
      // 给pageSize赋值
      this.queryStudentParam.pageSize = e
      // console.log('当前页码', e)
      this.getStudentMessage()
    },
    // 处理当前页数的改变
    handleCurrentChange (e) {
      // 给page赋值
      this.queryStudentParam.page = e
      // console.log('当前页的总记录数', e)
      this.getStudentMessage()
    },
    // 新增学生
    addStudent (formName) {
      this.$refs[formName].validate(async (valid) => {
        // 表单校验通过
        if (valid) {
          // 修改性别为1或0
          this.addStudentForm.gender = this.addStudentForm.gender === '男' ? 1 : 0
          const result = await addStudentMessage(this.addStudentForm)
          if (result.data.code === 1) {
            this.dialogTableVisible = false
            this.$message({ type: 'success', message: '添加成功' })
            // 将表单置为空
            this.addStudentForm = {}
            this.getStudentMessage()
          } else {
            // this.dialogTableVisible = false
            this.$message({ type: 'error', message: '添加失败' })
          }
        }
      })
    },
    // 修改学生信息回显(前端回显)
    getModifyStudentMessage (e) {
      console.log(e)
      this.modifyStudentForm.id = e.id
      this.modifyStudentForm.name = e.name
      this.modifyStudentForm.major = e.major
      this.modifyStudentForm.classNumber = e.classNumber
      this.modifyStudentForm.gender = e.gender === 1 ? '男' : '女'
      this.dialogTableVisibleUpdate = true
    },
    // 修改学生信息
    modifyStudentMessage (formName) {
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          this.modifyStudentForm.gender = this.modifyStudentForm.gender === '男' ? 1 : 0
          const result = await modifyStudentMessage(this.modifyStudentForm)
          if (result.data.code === 1) {
            this.dialogTableVisibleUpdate = false
            this.$message({ type: 'success', message: '修改成功' })
            // this.modifyStudentForm = {}  这里不能将表单置为空，否则会出现表单只能修改一次的问题
            this.getStudentMessage()
          } else {
            this.$message({ type: 'error', message: '修改失败' })
          }
        }
      })
    },
    // 删除一个学生
    deleteOneStudent (row) {
      // console.log(row)
      this.$confirm('确定要删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => { // 点击确定
        const result = await deleteStudentMessage(row.id)
        // console.log(result)
        if (result.data.code === 1) {
          this.$message({ type: 'success', message: '删除成功!' })
          this.getStudentMessage()
        } else {
          this.$message({ type: 'error', message: '删除失败!' })
        }
      }).catch(() => { // 点击取消
        this.$message({ type: 'info', message: '已取消删除' })
      })
    },
    // 批量删除学生信息
    deleteStudent () {
      // console.log(e)
      console.log(this.ids)
      this.$confirm('确定要删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => { // 点击确定
        const result = await deleteStudentMessage(this.ids)
        // console.log(result)
        this.$message({ type: 'success', message: '删除成功!' })
        if (result.data.code === 1) {
          this.$message({ type: 'success', message: '删除成功!' })
          this.getStudentMessage()
        } else {
          this.$message({ type: 'error', message: '删除失败!' })
        }
      }).catch(() => { // 点击取消
        this.$message({ type: 'info', message: '已取消删除' })
      })
    },
    // 处理数据的选择情况
    handleSelectionChange (e) {
      if (e.length > 0) {
        this.selectStatus = false
      } else {
        this.selectStatus = true
      }
      // 获取到id，将id赋值给ids，通过 , 隔开
      this.ids = []
      this.ids = e.map(ele => ele.id).join(',')
    }
  }
}
</script>

<style lang="less" scope>
.tableBar {
  height: 100px;
  align-items: center;
}

/* 分页样式 */
.pageList {
  // text-align: center;
  margin-top: 10px;
}

</style>
