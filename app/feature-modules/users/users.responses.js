export const USER_RESPONSES = {
    DATA_INVALID: {
        statusCode: 400,
        message: "Invalid data provided"
    },
    USER_NOT_FOUND: {
        statusCode: 404,
        message: "User not found"
    },
    EMAIL_ALREADY_EXISTS: {
        statusCode: 409,
        message: "Email already exists"
    },
    INVALID_ROLE: {
        statusCode: 400,
        message: "Invalid role. Must be either 'admin' or 'user'"
    },
    PASSWORD_REQUIRED: {
        statusCode: 400,
        message: "Password is required"
    },
    EMAIL_REQUIRED: {
        statusCode: 400,
        message: "Email is required"
    },
    NAME_REQUIRED: {
        statusCode: 400,
        message: "Name is required"
    }
}; 