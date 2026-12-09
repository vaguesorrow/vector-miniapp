const { merge } = require('webpack-merge')
const { DefinePlugin } = require('webpack')
const common = require('./webpack.common.js')

if (!process.env.API_BASE_URL) {
  throw new Error('Set API_BASE_URL to the Rails origin before building.')
}

const railsUrl = new URL(process.env.API_BASE_URL)
const localHttp = railsUrl.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(railsUrl.hostname)
if (railsUrl.protocol !== 'https:' && (!localHttp || process.env.CF_PAGES === '1')) {
  throw new Error('API_BASE_URL must use HTTPS outside local development.')
}

module.exports = merge(common, {
  mode: 'production',
  plugins: [new DefinePlugin({
    __API_BASE_URL__: JSON.stringify(railsUrl.origin),
    __MEDIA_ORIGIN__: JSON.stringify(railsUrl.origin)
  })]
})
