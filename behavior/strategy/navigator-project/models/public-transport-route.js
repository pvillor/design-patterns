const StrategyRoute = require('./strategy-route')

class PublicTransportRoute extends StrategyRoute {
  calculate(origin, destiny) {
    console.log(`Calculating public transport route from ${origin} to ${destiny}`)
  }
}

module.exports = PublicTransportRoute