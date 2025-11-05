const MathBasic = {
  _validateArgs(args) {
    if (args.length !== 2) {
      throw new Error('The function only accepts two parameters');
    }

    const [a, b] = args;

    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new Error('The function only accepts number parameters');
    }
    return args;
  },
  add(...args) {
    const [a, b] = this._validateArgs(args);
    return a + b;
  },
  subtract(...args) {
    const [a, b] = this._validateArgs(args);
    return a - b;
  },
  multiply(...args) {
    const [a, b] = this._validateArgs(args);
    return a * b;
  },
  divide(...args) {
    const [a, b] = this._validateArgs(args);
    return a / b;
  },
};

module.exports = MathBasic;