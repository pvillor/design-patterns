const StrategyRoute = require('./strategy-route')

class CarRoute extends StrategyRoute {
  calculate(origin, destiny) {
    console.log(`Calculating car route from ${origin} to ${destiny}`)
  }
}

module.exports = CarRoute