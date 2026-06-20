let ajInstance = null;

const getArcjet = async () => {
  if (ajInstance) return ajInstance;
  const arcjetModule = await import("@arcjet/node");
  const arcjet = arcjetModule.default;
  const { detectBot, shield, slidingWindow } = arcjetModule;

  ajInstance = arcjet({
    key: process.env.ARCJET_API_KEY, 
      rules: [
      shield({ mode: "LIVE" }),
      detectBot({
        mode: "DRY_RUN",
        allow: [
          "CATEGORY:SEARCH_ENGINE",
        ],
      }),
      slidingWindow({
        mode: "LIVE",
        max: 20,
        interval: "10s",
        window: "10s",
      }),
    ],
  });
  return ajInstance;
};

module.exports = { getArcjet };