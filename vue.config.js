const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  publicPath: './',
  transpileDependencies: true,
  devServer: {
    proxy: {
      '/api': {
        target: 'http://smart-shop.itheima.net',
        changeOrigin: true,
        onProxyReq: (proxyReq, req) => {
          // 移除 req.url 开头的 /api
          const apiPath = req.url.replace(/^\/api/, '')
          // 关键修改：将 ? 改为 &，确保查询参数格式正确
          proxyReq.path = `/index.php?s=/api${apiPath.replace('?', '&')}`
        }
      }
    }
  }
})
