const MaritimeLogistic = require('./logistic/maritime-logistic')
const LandLogistic = require('./logistic/land-logistic')

const transportType = 'land'

let transport

if (transportType === 'land') {
  transport = new LandLogistic()
} else if (transportType === 'maritime') {
  transport = new MaritimeLogistic()
}

transport.deliverCargo()