class Navigator {
  setStrategy(strategy) {
    this.strategy = strategy
  }

  calculateRoute(origin, destiny) {
    if (!this.strategy) {
      console.log('No strategy was defined')
      return
    }

    this.strategy.calculate(origin, destiny)
  }
}

module.exports = Navigator