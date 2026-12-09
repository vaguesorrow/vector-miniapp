const { merge } = require('webpack-merge')
const { DefinePlugin } = require('webpack')
const common = require('./webpack.common.js')
const path = require('path')

const railsOrigin = new URL(process.env.API_BASE_URL || 'http://127.0.0.1:3000').origin

module.exports = merge(common, {
  mode: 'development',
  devtool: 'inline-source-map',
  plugins: [new DefinePlugin({
    __API_BASE_URL__: JSON.stringify(''),
    __MEDIA_ORIGIN__: JSON.stringify(railsOrigin)
  })],
  devServer: {
    host: 'localhost',
    port: 8080,
    static: false,
    proxy: [
      {
        context: ['/api/v1/miniapp/articles'],
        target: railsOrigin,
        changeOrigin: true
      }
    ]
  },
  output: {
    path: path.resolve(__dirname, 'dev_build')
  }
})
