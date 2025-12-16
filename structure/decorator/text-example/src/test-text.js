const Text = require("./text");
const BoldDecorator = require("./bold-decorator");
const ItalicDecorator = require("./italic-decorator");
const UnderlinedcDecorator = require("./underlined-decorator");

let text = new Text('Link Start')

text = new BoldDecorator(new ItalicDecorator(text))

text = new UnderlinedcDecorator(text)

console.log(text.render())