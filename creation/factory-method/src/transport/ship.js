const Transport = require("./transport");

class Ship extends Transport {
  deliver() {
    console.log('Successful delivered by ship')
  }
}

module.exports = Ship