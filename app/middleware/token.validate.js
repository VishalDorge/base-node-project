import jwt from "jsonwebtoken";
import { getPublicKey } from "../utility/key.generate.js";

export const tokenValidator = (excludedPaths) => (req, res, next) => {
    try {
        if (excludedPaths.some(e => req.url.includes(e.url) && req.method === e.method)) return next();
        const { authorization } = req.headers;
        const token = authorization?.split(" ")[1];
        if (!token) return next({ message: "Unauthorize invalid token", statusCode: 401 });
        const publicKey = getPublicKey();
        const payload = jwt.verify(token, publicKey || "");
        res.locals.userId = payload.id;
        next();

    } catch (error) {
        next(error);
    }
}

export class ExcludedPath {
    url;
    method;
    excludeFromExcludePath;
    constructor(url, method, ...excludeFromExcludePath) {
        this.url = url;
        this.method = method;
        this.excludeFromExcludePath = excludeFromExcludePath;
    }
}