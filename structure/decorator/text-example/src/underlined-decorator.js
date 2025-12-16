const TextDecorator = require("./text-decorator");

class UnderlinedDecorator extends TextDecorator {
  render() {
    return `<u>${super.render()}</u>`
  }
}

module.exports = UnderlinedDecorator