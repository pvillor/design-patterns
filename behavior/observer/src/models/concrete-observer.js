const Observer = require('./observer')

class Customer extends Observer {
  constructor(name) {
    super()
    this.name = name
  }

  update() {
    console.log(`Customer ${this.name}: Product available!`)
  }
}

module.exports = Customer