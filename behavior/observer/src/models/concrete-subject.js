const Subject = require('./subject')

class Store extends Subject {
  constructor() {
    super()
  }

  addObserver(observer) {
    this.observers.push(observer)
  }

  removeObserver(observer) {
    this.observers = this.observers.filter(sub => sub !== observer)
  }

  notifyObservers() {
    console.log('Notifying subscribers...')
    this.observers.forEach(observer => observer.update())
  }

  receiveNewProduct() {
    console.log('New product has arrived in the store!')
    this.notifyObservers()
  }
}

module.exports = Store