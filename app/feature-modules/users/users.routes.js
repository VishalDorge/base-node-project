import express from "express";
import userServices from "./users.services.js";
import { ResponseHandler } from "../../utility/response.handler.js";
import { USER_RESPONSES } from "./users.responses.js";

const router = express.Router();

// Get all users
router.get("/", async (req, res, next) => {
    try {
        const result = await userServices.findLean();
        res.send(new ResponseHandler(result));
    } catch (error) {
        next(error);
    }
});

// Create new user
router.post("/", async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password || !role) throw USER_RESPONSES.DATA_INVALID;
        const result = await userServices.create(req.body);
        res.send(new ResponseHandler(result));
    } catch (error) {
        next(error);
    }
});

// Update user
router.put("/:id", async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, email, password, role } = req.body;

        if (!name && !email && !password && !role) throw USER_RESPONSES.DATA_INVALID;

        const result = await userServices.update(id, req.body);
        res.send(new ResponseHandler(result));
    } catch (error) {
        next(error);
    }
});

// Delete user
router.delete("/:id", async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await userServices.remove(id);
        res.send(new ResponseHandler(result));
    } catch (error) {
        next(error);
    }
});

export default router;
