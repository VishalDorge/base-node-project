export const pathLogger = (req, res, next) => {
    console.log(`${req.method}: ${req.originalUrl}`);
    next();
};