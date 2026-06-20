const { getArcjet } = require('../lib/arject.js');

const arjectMiddleware = async (req, res, next) => {
    try {
    const aj = await getArcjet();
    const { isSpoofedBot } = await import("@arcjet/inspect");
    const decision = await aj.protect(req);
    console.log("Arcjet decision", decision);

    if (decision.block) {
        if (isSpoofedBot(req)) {
            console.log("Request blocked due to suspected bot activity");
        }
        return res.status(403).json({
            status: "failed",
            message: "Forbidden - Request blocked by Arcjet"
        });
    }
    if(decision.isDenied()){ 
        if(decision.reason.isRateLimit()){
            console.log("Request blocked due to rate limiting , Please try again later");
            return res.status(429).json({
                status: "failed",
                message: "Too many requests"
            });
        }
        else if(decision.reason.isBot()){
            console.log("Request blocked due to bot detection");
            return res.status(403).json({
                status: "failed",
                message: "Forbidden - Bot activity detected"
            });
        }
    }
    if(decision.results.some(isSpoofedBot)){
        console.log("Request blocked due to suspected bot activity");
        return res.status(403).json({
            status: "failed",
            message: "Forbidden - Bot activity detected "
        });
    }
    next();
    } catch (error) {
        console.error("Error in Arcjet middleware", error);
        res.status(500).json({
            status: "error",
            message: "Server error",
        });
    }
};
module.exports = { arjectMiddleware };