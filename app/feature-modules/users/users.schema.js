import { BaseSchema } from "../../utility/base.schema.js";
import { model } from "mongoose";

const userSchema = new BaseSchema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true,
        enum: ["admin", "user"]
    }
})

export const userModel = model("Users", userSchema)