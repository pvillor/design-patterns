const StrategyRoute = require('./strategy-route')

class WalkingRoute extends StrategyRoute {
  calculate(origin, destiny) {
    console.log(`Calculating walking route from ${origin} to ${destiny}`)
  }
}

module.exports = WalkingRoute