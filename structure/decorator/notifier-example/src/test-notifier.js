const Notifier = require('./notifier')
const SMSDecorator = require('./sms-decorator')
const SlackDecorator = require('./slack-decorator')

const baseNotifier = new Notifier()
const smsNotifier = new SMSDecorator(baseNotifier)
const slackNotifier = new SlackDecorator(smsNotifier)

slackNotifier.send('System under maintenance!')
