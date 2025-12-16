const Transport = require("./transport");

class Truck extends Transport {
  deliver() {
    console.log('Successful delivered by truck')
  }
}

module.exports = Truck