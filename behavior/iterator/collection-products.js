const Iterator = require('./index')

class CollectionProducts {
  constructor() {
    this.products = []
  }

  add(product) {
    this.products.push(product)
  }

  createIterator() {
    return new Iterator(this.products)
  }
}

module.exports = CollectionProducts