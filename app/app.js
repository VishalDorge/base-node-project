import express from "express";
import { registerRoutes } from "./routes/routes.js";
import { connectToMongo } from "./db.connection/connection.mongo.js";

export const startServer = async () => {
    try {
        const app = express();
        await connectToMongo();
        registerRoutes(app);

        const { PORT } = process.env;
        
        app.listen(PORT || 3000, () => {
            console.log("server is listening on port :", PORT || 3000);
        })

    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}