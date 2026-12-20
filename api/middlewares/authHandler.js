const boom = require("@hapi/boom");
const passport = require("passport");

const authenticate = passport.authenticate("jwt", { session: false });

function checkRoles(...roles) {
  return (req, res, next) => {
    if (roles.includes(req.user?.role)) {
      return next();
    }
    next(boom.forbidden("You do not have permission for this action"));
  };
}

// Everyone can use the public methods; the rest need a token with one of the roles.
function protect({ roles, publicMethods = [] }) {
  const authorize = checkRoles(...roles);

  return (req, res, next) => {
    // Express answers HEAD with the GET route.
    const method = req.method === "HEAD" ? "GET" : req.method;
    if (publicMethods.includes(method)) {
      return next();
    }
    authenticate(req, res, (error) => (error ? next(error) : authorize(req, res, next)));
  };
}

module.exports = { protect };
