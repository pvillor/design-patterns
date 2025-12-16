class Subject {
  constructor() {
    this.observers = []
  }

  addObserver(observer) {
    throw new Error('Method addObserver must be implemented')
  }
  
  removeObserver(observer) {
    throw new Error('Method removeObserver must be implemented')
  }

  notifyObservers() {
    throw new Error('Method notifyObservers must be implemented')
  }
}

module.exports = Subject