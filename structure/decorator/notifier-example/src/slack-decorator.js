const NotifierDecorator = require("./notifier-decorator")

class SlackDecorator extends NotifierDecorator {
  send(message) {
    super.send(message)
    console.log(`Sending message by Slack: ${message}`)
  }
}

module.exports = SlackDecorator