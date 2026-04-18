<!-- 课程查看 教师端 -->
<template>
  <div class="teacher-root" @click="gotoDetail()">
    <div class="teacher-photo"></div>
    <div class="teacher-title">
        <slot name="title">高等数学</slot>
        <el-tag v-if="classStatus === 3" type="success" size="mini">
          {{ message }}
        </el-tag>
        <el-tag v-else-if="classStatus === 4" type="danger" size="mini">
          {{ message }}
        </el-tag>
        <el-tag v-else type="warning" size="mini">
          {{ message }}
        </el-tag>
    </div>
    <div class="teacher-footer">
        <el-button type="text">查看详情</el-button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    id: { type: Number },
    classStatus: { type: Number }
  },
  created () {
    this.showMessage()
  },
  data () {
    return {
      message: ''
    }
  },
  methods: {
    gotoDetail () {
      console.log(this.classStatus)
      this.$emit('gotoCourseDetail')
    },
    showMessage () {
      if (this.classStatus === 0) {
        this.message = '等待课程安排'
      } else if (this.classStatus === 1) {
        this.message = '待选'
      } else if (this.classStatus === 2) {
        this.message = '选课中'
      } else if (this.classStatus === 3) {
        this.message = '授课中'
      } else if (this.classStatus === 4) {
        this.message = '已结课'
      }
    }
  }
}
</script>

<style scope>
  .teacher-root {
      position: relative;
      top: 0;
      display: inline-block;
      margin: 21px;
      width: 200px;
      height: 240px;
      border-radius: 10px;
      background-color: rgb(255, 252, 252);
      box-shadow: 2px 2px 20px 1px rgba(180, 177, 177, 0.753);
      cursor: pointer;
      transition: all 400ms;
  }
  .teacher-root:hover {
      position: relative;
      top: -2px;
      box-shadow: 2px 2px 20px 2px rgba(122, 122, 122, 0.932);
      transition: all 400ms;
  }
  .teacher-photo {
      width: 100%;
      height: 68%;
      border-radius: 10px 10px 0 0;
      background-image: url("https://bpic.588ku.com/back_origin_min_pic/20/06/21/53cfa4e4505d62bbdce784b2ce6c4be8.jpg");
      background-size: cover;
  }
  .teacher-title {
    padding-left: 8px;
    width: 100%;
    height: 16%;
    line-height: 40px;
    font-weight: 550;
  }
  .teacher-footer {
      width: 100%;
      height: 16%;
      text-align: right;
      padding-right: 8px;
  }
  .el-tag {
    float: right;
    margin-right: 13px;
    margin-top: 10px;
  }
</style>
