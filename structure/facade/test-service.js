class EmailService {
  sendMail(to, message) {
    console.log(`Sending email to ${to}: ${message}`)
  }
}

class SMSService {
  sendSMS(to, message) {
    console.log(`Sending SMS to ${to}: ${message}`)
  }
}

class PushNotificationService {
  notify(to, message) {
    console.log(`Notifying ${to}: ${message}`)
  }
}

class NotificationFacade {
  constructor() {
    this.emailService = new EmailService() 
    this.smsService = new SMSService() 
    this.notificationService = new PushNotificationService()
  }

  sendNotification(type, to, message) {
    switch (type) {
      case 'mail':
        this.emailService.sendMail(to, message)
        break
      case 'sms':
        this.smsService.sendSMS(to, message)
        break
      case 'notification':
        this.notificationService.notify(to, message)
        break
      default:
        console.log('Invalid notification type')
    }
  }
}

const notifier = new NotificationFacade()

notifier.sendNotification('mail', 'john.doe@example.com', 'Your order has been sent!')
notifier.sendNotification('sms', '+0123456789', 'Your order has been sent!')
notifier.sendNotification('notification', 'john.doe', 'Your order has been sent!')