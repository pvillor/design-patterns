const Iterator = require('./index')

class CollectionUsers {
  constructor() {
    this.users = []
  }

  add(user) {
    this.users.push(user)
  }

  createIterator() {
    return new Iterator(this.users)
  }
}

module.exports = CollectionUsers