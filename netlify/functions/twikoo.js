const { twikoo } = require('twikoo');

exports.handler = async (event) => {
  return await twikoo(event);
};
