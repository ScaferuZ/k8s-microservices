// vue-overlay/vue.config.js
const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  // This tells Vue to prefix all asset links with '/overlay/'
  publicPath: '/overlay/'
})
