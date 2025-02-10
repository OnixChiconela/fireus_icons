
'use strict'

if (process.env.NODE_ENV === 'production') {
  module.exports = require('./fireusicons.cjs.production.min.js')
} else {
  module.exports = require('./fireusicons.cjs.development.js')
}
