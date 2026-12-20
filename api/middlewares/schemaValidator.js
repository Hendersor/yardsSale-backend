const boom = require("@hapi/boom");

function schemaValidator(schema, property) {
  return (req, res, next) => {
    const data = req[property];
    const { error, value } = schema.validate(data, { abortEarly: false });
    if (error) {
      return next(boom.badRequest(error));
    }
    // Keep what Joi cleaned up (trim, type conversion) instead of the raw input.
    req[property] = value;
    next();
  };
}

module.exports = { schemaValidator };
