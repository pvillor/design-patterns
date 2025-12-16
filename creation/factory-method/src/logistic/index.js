class Logistic {
  createTransport() {
    throw new Error('Methods createTransport() must be implemented')
  }

  deliverCargo() {
    const transport = this.createTransport()

    transport.deliver()
  }
}

module.exports = Logistic