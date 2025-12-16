const TextDecorator = require("./text-decorator");

class ItalicDecorator extends TextDecorator {
  render() {
    return `<i>${super.render()}</i>`
  }
}

module.exports = ItalicDecorator