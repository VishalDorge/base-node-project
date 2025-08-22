
export class ResponseHandler {
    constructor(data, error = null) {
        this.data = data;
        if (error && process.env.NODE_ENV === 'production') error.stack = undefined;
        this.error = error;
    }
}