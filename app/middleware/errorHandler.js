import { ResponseHandler } from "../utility/response.handler.js";

export const errorHandler = (err, req, res, next) => {
    console.error(err);
    res.status(err.statusCode || 500).send(new ResponseHandler(null, err));
}