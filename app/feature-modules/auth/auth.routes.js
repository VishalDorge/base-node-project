import { Router } from "express";
import { ResponseHandler } from "../../utility/response.handler.js";
import authServices from "./auth.services.js";
import { AUTH_RESPONSES } from "./auth.responses.js";

const router = Router();

router.post("/login", async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) throw AUTH_RESPONSES.DATA_INVALID;
        const result = await authServices.login(email, password);
        res.send(new ResponseHandler(result));
    } catch (error) {
        next(error);
    }
});

export default router;
