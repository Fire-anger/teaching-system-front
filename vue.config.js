const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    port: 8081, // 设置端口号为8081
    proxy: {
      '/api': { // 如果请求的前缀是/api 则代理会拦截下来这个请求，然后进行转发重新处理
        target: 'http://localhost:8080',
        ws: false,
        secure: false,
        changeOrigin: true,
        pathRewrite: { // 重写路径
          '^/api': ''
        }
      }
    }
  }
})
