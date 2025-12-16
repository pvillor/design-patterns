const Truck = require('../transport/truck') 
const Logistic = require('./index') 

class LandLogistic extends Logistic {
  createTransport() {
    return new Truck()
  }
}

module.exports = LandLogistic