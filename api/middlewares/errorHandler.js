const boom = require("@hapi/boom");
const {
  ValidationError,
  UniqueConstraintError,
  ForeignKeyConstraintError,
} = require("sequelize");

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }
  // Errors created by Express, such as a malformed JSON body, carry their own status.
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: err.message });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
}

// UniqueConstraintError extends ValidationError, so it has to be checked first.
function sequelizeErrorHandler(err, req, res, next) {
  if (err instanceof UniqueConstraintError) {
    return next(boom.conflict("The record already exists"));
  }
  if (err instanceof ForeignKeyConstraintError) {
    return next(boom.conflict("The operation breaks a relation between records"));
  }
  if (err instanceof ValidationError) {
    return next(boom.badRequest(err.message));
  }
  next(err);
}

function boomErrorHandler(err, req, res, next) {
  if (err.isBoom) {
    const { output } = err;
    return res.status(output.statusCode).json(output.payload);
  }
  next(err);
}

function notFoundHandler(req, res, next) {
  next(boom.notFound(`Cannot ${req.method} ${req.path}`));
}

module.exports = {
  errorHandler,
  sequelizeErrorHandler,
  boomErrorHandler,
  notFoundHandler,
};
