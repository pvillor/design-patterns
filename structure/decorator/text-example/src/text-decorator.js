const Text = require("./text");

class TextDecorator extends Text {
  constructor(text) {
    super()
    this.text = text
  }

  render() {
    return this.text.render()
  }
}

module.exports = TextDecorator