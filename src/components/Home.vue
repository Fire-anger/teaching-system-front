<!-- 首页 -->
<template>
  <div>
    <div class="block">
      <el-carousel height="150px">
        <el-carousel-item>
          <div style="background-image: url('https://ns-strategy.cdn.bcebos.com/ns-strategy/upload/fc_big_pic/part-00779-2260.jpg')"></div>
        </el-carousel-item>
        <el-carousel-item>
          <div style="background-image: url('https://img1.baidu.com/it/u=1147838241,1903287761&fm=253&fmt=auto?w=667&h=500')"></div>
        </el-carousel-item>
        <el-carousel-item>
          <div style="background-image: url('https://img2.baidu.com/it/u=2378381464,1333566623&fm=253&fmt=auto&app=138&f=JPEG?w=1280&h=758')"></div>
        </el-carousel-item>
        <el-carousel-item>
          <div style="background-image: url('https://img0.baidu.com/it/u=2797965348,3003181676&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500')"></div>
        </el-carousel-item>
      </el-carousel>
    </div>

    <div style="width: 100%;">
      <el-calendar v-model="value"></el-calendar><!-- style="background-color: #c4dcfa;" -->
    </div>
  </div>

</template>

<script>
export default {
  name: 'HomeVue',
  data () {
    return {
      value: new Date()
    }
  }
}
</script>

<style scope>
  .block div {
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
  }
</style>
