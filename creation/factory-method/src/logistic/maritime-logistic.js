const Ship = require('../transport/ship') 
const Logistic = require('./index') 

class MaritimeLogistic extends Logistic {
  createTransport() {
    return new Ship()
  }
}

module.exports = MaritimeLogistic