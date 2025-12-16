const Customer = require("./models/concrete-observer");
const Store = require("./models/concrete-subject");

const store = new Store()
const customerA = new Customer('John')
const customerB = new Customer('Doe')
const customerC = new Customer('Jane')

store.addObserver(customerA)
store.addObserver(customerB)
store.addObserver(customerC)

store.removeObserver(customerC)

store.receiveNewProduct()