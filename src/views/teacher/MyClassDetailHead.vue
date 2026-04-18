<template>
  <div class="ClassHead-root">
    <div style="padding: 5px">
        <el-button icon="el-icon-arrow-left" size="mini" @click="goBack">返回</el-button>
    </div>
    <div class="ClassHead-left"></div>
    <div class="ClassHead-right">
        <div class="ClassHead-title">
            <slot name="title">高等数学</slot>
            <slot name="tag">
                <el-tag
                    type="warning"
                    size="mini"
                    style="margin-left: 8px;">
                    授课中
                </el-tag>
            </slot>
        </div>
        <div class="ClassHead-front">
            上课时间：<slot name="time">每周五第七八节</slot>
        </div>
        <div class="ClassHead-front">
            上课地点：<slot name="place">建兵楼101</slot>
        </div>
        <div class="ClassHead-front">
            简介：<slot name="description">沉醉于知识的海洋吧！！！</slot>
        </div>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    goBack () {
      this.$router.push('/teacher/myClass')
    }
  }
}
</script>

<style scope>
    .ClassHead-root {
        overflow: hidden;
        width: 100%;
        height: 30vh;
        /* background-color: aqua; */
    }
    .ClassHead-left {
        display: inline-block;
        width: 30%;
        height: 100%;
        border-radius: 10px;
        /*  */
        /* background-image: url('https://img1.baidu.com/it/u=2788966837,658667475&fm=253&fmt=auto&app=138&f=JPEG?w=750&h=500'); */
        background-image: url('https://ts1.tc.mm.bing.net/th/id/R-C.f7530826ebfe6b42c6d42253bac6153d?rik=JYIKz8yEvjuRmg&riu=http%3a%2f%2fwww.quazero.com%2fuploads%2fallimg%2f140303%2f1-140303215013.jpg&ehk=feA%2f5sUIHbzCYEj7Mq8o2hZrIFNOsnnwOBX0gVUVpOI%3d&risl=&pid=ImgRaw&r=0');
        background-repeat: round;
    }
    .ClassHead-right {
        display: inline-block;
        margin-left: 20px;
        padding: 12px;
        width: 53%;
        height: 100%;
        background-color: rgb(255, 255, 255);
        border-radius: 10px;
        vertical-align: top; /* 从顶部对齐 */
    }
    .ClassHead-title {
        position: relative;
        font-size: 24px;
        font-weight: 550;
    }
    .ClassHead-front {
        padding-top: 10px;
        /* padding-left: 4px; */
        font-size: xx-small;
        color: rgb(84, 82, 82);
    }
</style>
