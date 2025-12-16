const Navigator = require('./models/navigator')
const CarRoute = require('./models/car-route')
const PublicTransportRoute = require('./models/public-transport-route')
const WalkingRoute = require('./models/walking-route')

const navigator = new Navigator()

navigator.setStrategy(new CarRoute())
navigator.calculateRoute('house', 'airport')

navigator.setStrategy(new PublicTransportRoute())
navigator.calculateRoute('airport', 'hotel')

navigator.setStrategy(new WalkingRoute())
navigator.calculateRoute('hotel', 'beach')