'use strict';

function errorHandler(err, req, res, next) {
  let status = 500;
  let message = "Internal Server Error";

  console.log("=== ERROR LOG ===");
  console.log(err); 

  if (err.name === "InvalidUser") {
    status = 401; // Unauthorized
    message = err.message || "Email atau password salah.";
  } else if (err.name === "InvalidInput" || err.name === "BadRequest") {
    status = 400; // Bad Request
    message = err.message || "Input tidak valid.";
  } else if (err.name === "Unauthorized") {
    status = 401;
    message = err.message || "Akses tidak diizinkan.";
  } else if (err.name === "Forbidden") {
    status = 403;
    message = "Anda tidak memiliki akses ke fitur ini.";
  } else if (err.name === "NotFound") {
    status = 404;
    message = err.message || "Data tidak ditemukan.";
  } else if (err.name === "JsonWebTokenError") {
    status = 401;
    message = "Token tidak valid.";
  } else if (err.name === "TokenExpiredError") {
    status = 401;
    message = "Token sudah kedaluwarsa, silakan login kembali.";
  } else if (err.name === "SequelizeValidationError" || err.name === "SequelizeUniqueConstraintError") {
    status = 400;
    message = err.errors[0].message;
  }

  res.status(status).json({
    message: message
  });
}

module.exports = errorHandler;