import { pathLogger } from "../middleware/logger.js";
import express, { json, urlencoded } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import routes, { excludedPaths } from "./routes.data.js";
import { errorHandler } from "../middleware/errorHandler.js";
import { ResponseHandler } from "../utility/response.handler.js";
import { tokenValidator } from "../middleware/token.validate.js";
import { adminApiLimiter } from "../middleware/rateLimiter.js";

export const registerRoutes = (app) => {

    app.use(cors({
        origin: true, // Allow all origins
        credentials: true // Allow cookies to be sent with requests
    }));
    app.use(json());
    app.use(urlencoded({ extended: true }));
    app.use(cookieParser());
    app.use(pathLogger);
    app.use(express.static('public'));

    app.get("/health", (req, res) => {
        res.send(new ResponseHandler("OK"));
    });

    app.use(tokenValidator(excludedPaths));
    app.use(adminApiLimiter);

    for(let route of routes){
        app.use(route.path, route.router);
    }

    app.use(errorHandler);
}