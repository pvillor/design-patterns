const NotifierDecorator = require("./notifier-decorator")

class SMSDecorator extends NotifierDecorator {
  send(message) {
    super.send(message)
    console.log(`Sending message by SMS: ${message}`)
  }
}

module.exports = SMSDecorator