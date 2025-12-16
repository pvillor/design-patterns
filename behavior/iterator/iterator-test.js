const CollectionUsers = require('./collection-users')
const CollectionProducts = require('./collection-products')

const users = new CollectionUsers()
users.add({ name: 'John Doe', age: 69 })
users.add({ name: 'Jane Doe', age: 69 })
users.add({ name: 'Johnny Doe', age: 69 })

// const usersIterator = users.createIterator()

// console.log('Iterating users: ')

// while (usersIterator.hasNext()) {
//   console.log(usersIterator.next())
// }

// console.log('Iterating reversed users: ')

// while (usersIterator.hasPrevious()) {
//   console.log(usersIterator.previous())
// }

const products = new CollectionProducts()
products.add({ name: 'Mouse', price: 1000 })
products.add({ name: 'Headset', price: 1000 })
products.add({ name: 'Keyboard', price: 1000 })

const productsIterator = products.createIterator()

console.log('Iterating products: ')

while (productsIterator.hasNext()) {
  console.log(productsIterator.next())
}

console.log('Iterating reversed products: ')

while (productsIterator.hasPrevious()) {
  console.log(productsIterator.previous())
}