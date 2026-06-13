
const arcjet = require("@arcjet/node").default;
const { detectBot, shield, slidingWindow } = require("@arcjet/node");
const aj = arcjet({
  key: process.env.ARCJET_API_KEY, 
    rules: [
    // Shield protects your app from common attacks e.g. SQL injection
    shield({ mode: "LIVE" }),
    // Create a bot detection rule
    detectBot({
      mode: "DRY_RUN", // Blocks requests. Use "DRY_RUN" to log only
      // Block all bots except the following
      allow: [
        "CATEGORY:SEARCH_ENGINE", // Google, Bing, etc
        // Uncomment to allow these other common bot categories
        // See the full list at https://arcjet.com/bot-list
        //"CATEGORY:MONITOR", // Uptime monitoring services
        //"CATEGORY:PREVIEW", // Link previews e.g. Slack, Discord
      ],
    }),
    // Create a token bucket rate limit. Other algorithms are supported.
    slidingWindow({
      mode: "LIVE",
      max: 20, // Allow 20 requests per interval
      interval: "10s", // Refill tokens every 10 seconds
      window: "10s", // Track requests in 10 second windows
    }),
  ],
});

module.exports = {aj};