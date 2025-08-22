import rateLimit from 'express-rate-limit';
import { excludedPaths } from '../routes/routes.data.js';

// --- Rate Limiter for Public-Facing API ---
// This limiter is stricter. It targets the chat widget API, which is unauthenticated
// and more vulnerable to spam or automated attacks. We identify users by their IP address.
export const publicApiLimiter = rateLimit({
    // Time window: 15 minutes (in milliseconds)
    windowMs: 15 * 60 * 1000, 
    
    // Max requests per IP address per windowMs
    max: 100, 
    
    // Message to send when the limit is exceeded
    message: 'Too many requests from this IP, please try again after 15 minutes.',
    
    // Standard headers for rate limit information (RateLimit-Limit, RateLimit-Remaining, etc.)
    standardHeaders: true, 
    
    // Disable legacy headers (X-RateLimit-Limit, etc.)
    legacyHeaders: false, 
});


// --- Rate Limiter for Authenticated Admin API ---
// This limiter is more generous. It applies to logged-in users performing actions
// on the admin dashboard. We can trust these users more, but we still want to
// prevent accidental or malicious abuse.
export const adminApiLimiter = rateLimit({
    // Time window: 15 minutes
    windowMs: 15 * 60 * 1000,
    
    // Max requests per authenticated user (or IP as fallback) per windowMs
    max: 500, 
    
    // A more professional error message for logged-in users
    message: {
        status: 429,
        message: 'You have made too many requests. Please try again later.'
    },

    standardHeaders: true,
    legacyHeaders: false,

    keyGenerator: (req, res) => {
        return res.locals.userId || req.ip;
    },

    skip: (req, res) => {
        return excludedPaths.some(e => req.path.includes(e.url) && req.method === e.method);
    }
});