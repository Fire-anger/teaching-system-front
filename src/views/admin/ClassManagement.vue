<!-- 教学安排 -->
<template>

  <div>
    <div class="tableBar">
        <label style="margin-right: 3px;">课程：</label>
        <el-input v-model="sendDataForRequest.className" placeholder="请入课程名称" style="width: 14%;padding: 10px"></el-input>

        <label style="margin-right: 3px">教师：</label>
        <el-input v-model="sendDataForRequest.teacherName" placeholder="请输入教师姓名" style="width: 14%;padding: 10px"></el-input>
        <span style="margin-left: 300px;">
            <el-button type="warning"  size="medium" @click="getTableData">查询</el-button> <!-- style="background-color: #ffca28;" -->
            <!-- <el-button type="primary" size="medium" :disabled="deleteButtonStatus" @click="assignClassAgain">重新排课</el-button> -->
            <el-button type="danger" size="medium" :disabled="deleteButtonStatus" @click="deleteAssignClass">批量删除</el-button>
        </span>
        <span style="margin-left: 50px">
          <label >选课：</label>
          <!-- <el-switch v-model="choiceOrStop" @change="chooseClass" active-color="#13ce66" inactive-color="#ff4949">
          </el-switch> -->
          <el-button :type="choiceClassMessage.buttonColor" @click="chooseClass" size="medium">{{ choiceClassMessage.choiceButton }}</el-button>
        </span>
        <span v-show="choiceClassMessage.choiceOrCancel" style="padding-left:20px">
          <span class="dot"></span>
          选课中
        </span>

    </div>
    <!-- Table表格 展示数据 -->
    <el-table :data="tableData" tooltip-effect="dark" class="tableBox" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="name" label="课程名称"   show-overflow-tooltip>
          <!-- <template slot-scope="scope">{{ scope.row.date }}</template> -->
        </el-table-column>
        <el-table-column prop="teacherName" label="教师"  />

        <el-table-column prop="score" label="学分"  show-overflow-tooltip/>
        <el-table-column prop="place" label="上课地点" show-overflow-tooltip/>
        <el-table-column prop="classTime" label="上课时间"  show-overflow-tooltip />
        <el-table-column prop="classStatus" label="课程状态" show-overflow-tooltip/>
        <el-table-column label="操作" width="300px" show-overflow-tooltip>
          <template slot-scope="scope"> <!-- 利用slot-scope="scope"获取当前行的数据 -->
            <el-button type="info" :disabled="scope.row.selectStatus" icon="el-icon-edit" size="small" @click="assignClass(scope.row)">排课</el-button>
            <el-button type="success" :disabled="scope.row.classOverStatus || choiceClassMessage.choiceOrCancel" icon="el-icon-success" size="small" @click="classOver(scope.row)">结课</el-button>
            <el-button type="danger" :disabled="choiceClassMessage.choiceOrCancel" icon="el-icon-delete" size="small" @click="deleteOneAssignClass(scope.row)">删除</el-button>
          </template>
        </el-table-column>
    </el-table>
    <!-- 分页 -->
    <el-pagination class="pageList"
    @size-change="handleSizeChange"
    @current-change="handleCurrentChange"
    :page-sizes="[10, 20, 30, 40]"
    :page-size="sendDataForRequest.pageSize"
    :current-page="sendDataForRequest.page"
    layout="total, sizes, prev, pager, next, jumper"
    :total="total"
    style="text-align: center">
    </el-pagination>

    <!-- 对话框（排课） -->
    <el-dialog title="排课" :visible.sync="dialogFormEditionVisible" style="width: 60%; margin: 0 auto;">
      <el-form :model="assignClassFormData" ref="assignClassFormData" :rules="rules" size="small">
        <el-form-item label="课程名称：" label-width="100px" prop="name">
          <el-input v-model="assignClassFormData.name" autocomplete="off"  style="width: 250px;"></el-input>
        </el-form-item>
        <el-form-item label="教师：" label-width="100px" prop="teacherName">
          <el-select v-model="assignClassFormData.teacherName" placeholder="请选择教师" style="width: 250px;">
              <el-option v-for="item in allTeacherName" :label="item.name" :value="item.name" :key="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item label="学分：" label-width="100px" prop="score">
          <el-select v-model="assignClassFormData.score" placeholder="请选择学分" style="width: 250px;">
              <el-option v-for="item in credits" :label="item" :value="item" :key="item"/>
          </el-select>
        </el-form-item>
        <el-form-item label="上课时间：" label-width="100px" prop="classTime">
          <el-input v-model="assignClassFormData.classTime" autocomplete="off"  style="width: 250px;"></el-input>
        </el-form-item>
        <el-form-item label="上课地点：" label-width="100px" prop="place">
          <el-select v-model="assignClassFormData.place" placeholder="请选择地点" style="width: 250px;">
              <el-option v-for="item in place" :label="item" :value="item" :key="item"/>
          </el-select>
        </el-form-item>
        <el-form-item label="简介：" label-width="100px" prop="description">
          <el-input type="textarea" v-model="assignClassFormData.description"  style="width: 250px; resize: none;"/>
          <!-- <textarea style="resize: none;width: 250px;height: 80px; border: 2px solid rgb(220,223,230);"  v-model="form.description"></textarea> -->
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormEditionVisible = false">取 消</el-button>
        <el-button type="primary" @click="updateInfo('assignClassFormData')">确 定</el-button>
      </div>
    </el-dialog>

    <!-- 开启选课，对话框选择选课时间 -->
    <el-dialog title="请选择选课的时间段" :visible.sync="dialogChooseTimeVisible"  style="height: 2000px;">
      <!-- <label></label> -->
      <div style="text-align: center;">
        <el-date-picker
        v-model="chooseClassTime"
        type="datetimerange"
        range-separator="至"
        start-placeholder="选课开始时间"
        end-placeholder="选课结束时间">
        </el-date-picker>
      </div>
      <div style="text-align: center; padding: 30px;">
        <el-button type="primary" @click="chooseTime">确定</el-button>
        <el-button type="info" @click="cancelChooseTime">取消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
/* saveChoiceClassMessage  reassignClass */
import { getPassClassPage, getAllTeacherName, modifyAssignClassMessage, deleteAssignClass, saveChoiceClassMessage, modifyClassStatus, getChoiceClassMessage, modifyClassStatusByIds, saveClassStatus1Ids, getClassStatus1Ids } from '@/api/admin/admin'
export default {
  created () {
    this.getTableData()
    // 读取浏览器中的信息存入到choiceClassMessage
    this.choiceClassMessage = getChoiceClassMessage()
  },
  data () {
    return {
      credits: [1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.0], // 学分
      place: [
        '教学楼101', '教学楼102', '教学楼103', '教学楼104', '教学楼105',
        '信息楼101', '信息楼102', '信息楼103', '信息楼104', '信息楼105',
        '建兵楼101', '建兵楼102', '建兵楼103', '建兵楼104', '建兵楼105',
        '体育馆', '田径场', '篮球场'
      ], // 上课地点
      choiceOrStop: false, // 选课按钮
      tableData: [], // 接受分页查询的结果
      total: null,
      sendDataForRequest: { // 发送分页查询参数的封装对象
        page: 1,
        pageSize: 10,
        className: '',
        teacherName: ''
      },
      dialogFormEditionVisible: false, // 排课(修改)的对话框
      allTeacherName: [],
      assignClassFormData: {}, // 排课表单数据
      ids: [], // 删除已通过的课程
      deleteButtonStatus: true,
      choiceClassMessage:
      {
        choiceButton: '', // 文字展示
        choiceOrCancel: null, // 用于选择开启还是取消选课
        buttonColor: '', // button颜色样式
        beginTime: '', // 选课开始时间
        endTime: '' // 选课结束时间
      },
      dialogChooseTimeVisible: false,
      chooseClassTime: [], // 记录时间范围
      classStatus1Ids: [], // 存储 当前处于选课中的课程id
      rules: {
        name: [
          { required: true, message: '请输入课程名称', trigger: 'blur' }
        ],
        teacherName: [
          { required: true, message: '请输入教师姓名', trigger: 'blur' }
        ],
        score: [
          { required: true, message: '请选择课程学分', trigger: 'blur' }
        ],
        classTime: [
          { required: true, message: '请输入上课时间', trigger: 'blur' }
        ],
        place: [
          { required: true, message: '请选择上课地点', trigger: 'blur' }
        ],
        description: [
          { min: 0, max: 60, message: '字数在60个字符以内', trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    // 分页查询已通过的课程信息
    async getTableData () {
      const result = await getPassClassPage(this.sendDataForRequest)
      console.log(result)
      this.tableData = result.data.data.records
      this.total = result.data.data.total
      // 根据后端的classStatus值进行修改
      this.tableData = this.tableData.map(ele => {
        if (ele.classStatus === 0) {
          ele.selectStatus = false
          ele.classOverStatus = true
          ele.classStatus = '等待课程安排'
        } else if (ele.classStatus === 1) {
          ele.selectStatus = true // 当课程已经被排课，该按钮不允许点击
          ele.classOverStatus = false
          ele.classStatus = '待选'
        } else if (ele.classStatus === 2) {
          ele.selectStatus = true // 当课程已经被排课，该按钮不允许点击
          ele.classOverStatus = false
          ele.classStatus = '可选'
        } else if (ele.classStatus === 3) {
          ele.selectStatus = true // 当课程已经被排课，该按钮不允许点击
          ele.classOverStatus = false
          ele.classStatus = '授课中'
        } else if (ele.classStatus === 4) {
          ele.selectStatus = true // 当课程已经被排课，该按钮不允许点击
          ele.classOverStatus = true // 当课程已结课，该按钮不允许点击
          ele.classStatus = '已结课'
        }
        return ele
      })
    },
    // 当前页码总记录数更改
    handleSizeChange (e) {
      // console.log(e)
      this.sendDataForRequest.pageSize = e
      this.getTableData()
    },
    // 当前页码更改
    handleCurrentChange (e) {
      // console.log(e)
      this.sendDataForRequest.page = e
      this.getTableData()
    },
    // 点击排课按钮
    async assignClass (e) {
      // e为当前行的数据
      this.dialogFormEditionVisible = true
      const result = await getAllTeacherName() // 获取所有的教师姓名
      this.allTeacherName = result.data.data
      // this.assignClassFormData = e  会出现修改this.assignClassFormData也影响到了scope.row的值
      // 创建一个独立的副本，避免直接引用 scope.row
      this.assignClassFormData = JSON.parse(JSON.stringify(e)) // 使用深拷贝
      // console.log('e', e)
    },
    // 修改已通过审核的课程
    updateInfo (formName) {
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          const item = this.allTeacherName.find(item => item.name === this.assignClassFormData.teacherName)
          this.assignClassFormData.teacherId = item.id // 将选中的教师的id赋值给teacherId
          const result = await modifyAssignClassMessage(this.assignClassFormData)
          if (result.data.code === 1) {
            this.dialogFormEditionVisible = false
            this.$message({ type: 'success', message: '排课成功' })
            this.getTableData()
          }
          // console.log(this.assignClassFormData)
        } else {
          this.$message({ type: 'error', message: '请按要求输入内容' })
        }
      })
    },
    // 删除一个已通过的课程
    deleteOneAssignClass (row) {
      console.log(row)
      this.$confirm('确定要删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => { // 点击确定
        console.log(this.ids)
        const result = await deleteAssignClass(row.id)
        if (result.data.code === 1) {
          this.$message({ type: 'success', message: '删除成功' })
          this.getTableData() // 重新获取数据
        } else {
          this.$message({ type: 'error', message: '删除失败' })
        }
      }).catch(() => { // 点击取消
        this.$message({ type: 'info', message: '已取消删除' })
      })
    },
    // 选中复选框，解除"批量删除"按钮的锁定，并给ids赋值
    handleSelectionChange (value) {
      // console.log(value)
      if (value.length > 0) {
        this.deleteButtonStatus = false
      } else {
        this.deleteButtonStatus = true
      }
      // 获取到id，将id赋值给ids，通过 , 隔开
      this.ids = []
      // 得到的是一个通过 , 分隔开的字符串  如 1,2,3
      this.ids = value.map(ele => ele.id).join(',')
      // 得到的是一个数组  [1,2,3]
      // this.ids = value.map(ele => ele.id)
    },
    // 批量删除已通过的课程
    deleteAssignClass () {
      this.$confirm('确定要删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => { // 点击确定
        const result = await deleteAssignClass(this.ids)
        if (result.data.code === 1) {
          this.$message({ type: 'success', message: '删除成功' })
          this.getTableData() // 重新获取数据
        } else {
          this.$message({ type: 'error', message: '删除失败' })
        }
      }).catch(() => { // 点击取消
        this.$message({ type: 'info', message: '已取消删除' })
      })
    },
    // 修改已完成的课程为已结课
    classOver (row) {
      this.$confirm('确定要结课吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => { // 点击确定
        const result = await modifyClassStatus(row.id)
        if (result.data.code === 1) {
          this.$message({ type: 'success', message: '修改成功' })
          this.getTableData() // 重新获取数据
        } else {
          this.$message({ type: 'error', message: '修改失败' })
        }
      }).catch(() => { // 点击取消
        this.$message({ type: 'info', message: '已取消修改' })
      })
    },
    // 按钮选课
    chooseClass () {
      if (this.choiceClassMessage.choiceOrCancel) {
        this.$confirm(`确定要${this.choiceClassMessage.choiceButton}吗？`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => { // 点击确定
          // 读取浏览器中的信息存入到choiceClassMessage
          this.choiceClassMessage = getChoiceClassMessage()
          // console.log(this.choiceClassMessage)
          this.choiceClassMessage.choiceOrCancel = !this.choiceClassMessage.choiceOrCancel
          this.$notify.success({ title: `${this.choiceClassMessage.choiceButton}成功`, showClose: false })
          this.choiceClassMessage.choiceButton = this.choiceClassMessage.choiceOrCancel === false ? '开启选课' : '取消选课'
          this.choiceClassMessage.buttonColor = this.choiceClassMessage.choiceOrCancel === false ? 'primary' : 'success'
          this.choiceClassMessage.beginTime = ''
          this.choiceClassMessage.endTime = ''
          saveChoiceClassMessage(this.choiceClassMessage) // 存入到本地浏览器
          // 这里是取消选课，this.classStatus1Ids数组不用调用，继续使用这个数组中的id值
          this.classStatus1Ids = getClassStatus1Ids() // 从本地浏览器获取课程id
          // 将 2可选 置为 3授课中
          modifyClassStatusByIds(this.classStatus1Ids, 3)
          this.getTableData() // 重新渲染
        }).catch(() => { // 点击取消
          this.$message({ type: 'info', message: '已取消修改' })
        })
      } else {
        this.dialogChooseTimeVisible = true
      }
    },
    // 对话框点击选课确定
    chooseTime () {
      // 获取待选为1的数组
      this.getClassStatusIds()
      if (this.classStatus1Ids.length === 0) {
        this.$message({ type: 'error', message: '开启选课失败，当前没有处于待选状态的课程！' })
        this.dialogChooseTimeVisible = false
        return
      }

      // 读取浏览器中的信息存入到choiceClassMessage
      this.choiceClassMessage = getChoiceClassMessage()
      // console.log(this.choiceClassMessage)
      this.choiceClassMessage.choiceOrCancel = !this.choiceClassMessage.choiceOrCancel
      this.$notify.success({ title: `${this.choiceClassMessage.choiceButton}成功`, showClose: false })
      this.choiceClassMessage.choiceButton = this.choiceClassMessage.choiceOrCancel === false ? '开启选课' : '取消选课'
      this.choiceClassMessage.buttonColor = this.choiceClassMessage.choiceOrCancel === false ? 'primary' : 'success'

      // 格式化得到选课开始时间和选课结束时间
      if (this.chooseClassTime && this.chooseClassTime[0] && this.chooseClassTime[1]) {
        this.chooseClassTime[0] = this.formatDate(this.chooseClassTime[0])
        this.chooseClassTime[1] = this.formatDate(this.chooseClassTime[1])
      }
      // console.log(this.chooseClassTime[0])
      // console.log(this.chooseClassTime[1])
      this.choiceClassMessage.beginTime = this.chooseClassTime[0]
      this.choiceClassMessage.endTime = this.chooseClassTime[1]
      saveChoiceClassMessage(this.choiceClassMessage) // 存入到本地浏览器

      // 将 1待选 的置为 2可选
      saveClassStatus1Ids(null) // 清空本地浏览器的数据
      modifyClassStatusByIds(this.classStatus1Ids, 2)
      saveClassStatus1Ids(this.classStatus1Ids) // 存储课程id到本地存储
      this.dialogChooseTimeVisible = false
      this.getTableData() // 重新渲染
    },
    // 获得课程状态为待选的id
    getClassStatusIds () {
      this.classStatus1Ids = []
      this.tableData.forEach(ele => {
        if (ele.classStatus === '待选') {
          this.classStatus1Ids.push(ele.id)
        }
      })
    },
    // 对话框取消选课
    cancelChooseTime () {
      this.dialogChooseTimeVisible = false
    },
    // 格式化日期为 "YYYY-M-D HH:mm:ss" 格式
    formatDate (date) {
      if (!date) return ''
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0') // 月份从0开始，补零
      const day = String(date.getDate()).padStart(2, '0') // 补零
      const hours = String(date.getHours()).padStart(2, '0') // 补零
      const minutes = String(date.getMinutes()).padStart(2, '0') // 补零
      const seconds = String(date.getSeconds()).padStart(2, '0') // 补零
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
    }
    // 重新排课  将课程状态修改为待选1 清空上课地点和上课时间
    // assignClassAgain () {
    //   this.$confirm('确定要重新排课这些课程吗？', '提示', {
    //     confirmButtonText: '确定',
    //     cancelButtonText: '取消',
    //     type: 'warning'
    //   }).then(async () => { // 点击确定
    //     console.log(this.ids)
    //     const result = await reassignClass(this.ids)
    //     if (result.data.code === 1) {
    //       this.$message({ type: 'success', message: '重新排课成功' })
    //       this.getTableData() // 重新渲染
    //     } else {
    //       this.$message({ type: 'error', message: '重新排课失败' })
    //     }
    //   }).catch(() => { // 点击取消
    //     this.$message({ type: 'info', message: '已取消删除' })
    //   })
    // }
  }
}
</script>

<style scope>
.tableBar {
  padding: 0 50px;
}
.el-dialog__header {
  text-align: center;
}
.dot {
  display: inline-block; /* 使 span 元素可以设置宽高 */
  width: 10px; /* 点的直径 */
  height: 10px; /* 点的直径 */
  background-color: #67c23a; /* 绿色 */
  border-radius: 50%; /* 圆形 */
}
</style>
