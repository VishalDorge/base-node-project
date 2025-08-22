import { AUTH_RESPONSES } from "./auth.responses.js";
import userServices from "../users/users.services.js";
import jwt from "jsonwebtoken";
import { getPrivateKey } from "../../utility/key.generate.js";

const login = async (email, password) => {
    try {
        const user = await userServices.findOneLean({ email, password });
        if (!user) throw AUTH_RESPONSES.INVALID_CREDENTIALS;
        const token = jwt.sign({ id: user._id }, getPrivateKey(), { algorithm: 'RS256' });
        return token;
    } catch (error) {
        throw error;
    }
}

export default {
    login
}

