class SingletonLogger {
  constructor() {
    if (SingletonLogger.instance) {
      return SingletonLogger.instance
    }

    this.logs = []
    SingletonLogger.instance = this
  }

  log(message) {
    this.logs.push(message)
    console.log(`Message: ${message}`)
  }

  print() {
    console.log(this.logs.length)
  }
}

module.exports = SingletonLogger