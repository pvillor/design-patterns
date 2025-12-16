const TextDecorator = require("./text-decorator");

class BoldDecorator extends TextDecorator {
  render() {
    return `<b>${super.render()}</b>`
  }
}

module.exports = BoldDecorator