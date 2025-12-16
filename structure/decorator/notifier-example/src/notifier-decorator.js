const Notifier = require("./notifier")

class NotifierDecorator extends Notifier {
  constructor(notifier) {
    super()
    this.notifier = notifier
  }

  send(message) {
    this.notifier.send(message)
  }
}

module.exports = NotifierDecorator