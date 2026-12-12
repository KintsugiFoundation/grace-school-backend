/**
 * errorHandler.js
 * Centralised Express error-handling middleware.
 *
 * Handles common application, validation and database errors
 * while avoiding exposure of internal error details to clients.
 */

const errorHandling = (err, req, res, next) => {

    // Delegate if the response has already started.
    if (res.headersSent) {
        return next(err);
    }

    // Log full error details on the server.
    console.error("Application Error:", {
        method: req.method,
        url: req.originalUrl,
        message: err.message,
        stack: err.stack,
    });

    let statusCode = err.statusCode || err.status || 500;
    let message = "Something went wrong";

    // MongoDB duplicate key error.
    if (err.code === 11000) {
        statusCode = 409;
        message = "A record with this information already exists";
    }

    // Mongoose validation error.
    else if (err.name === "ValidationError") {
        statusCode = 400;
        message = "Invalid data provided";
    }

    // Invalid MongoDB ObjectId.
    else if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource identifier";
    }

    // Joi validation error, if forwarded here.
    else if (err.name === "ValidationError" && err.isJoi) {
        statusCode = 400;
        message = "Invalid request data";
    }

    // Known HTTP errors.
    else if (statusCode >= 400 && statusCode < 500) {
        message = err.message || "Request could not be completed";
    }

    // Prevent invalid status codes.
    if (statusCode < 400 || statusCode > 599) {
        statusCode = 500;
        message = "Something went wrong";
    }

    return res.status(statusCode).json({
        status: statusCode,
        message,
    });
};

export default errorHandling;