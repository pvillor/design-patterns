// const Logger = require('./logger')
const Logger = require('./singleton-logger')

const logger1 = new Logger()
const logger2 = new Logger()

logger1.log('first message')
logger2.log('second message')

logger1.print()
logger2.print()
