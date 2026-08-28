// Simple reusable request validators (avoids adding a full validation library for the hackathon)

export const requireFields = (fields) => (req, res, next) => {
  const missing = fields.filter((f) => req.body[f] === undefined || req.body[f] === null || req.body[f] === "");
  if (missing.length) {
    return res.status(400).json({ message: `Missing required fields: ${missing.join(", ")}` });
  }
  next();
};

export const validateObjectId = (paramName) => (req, res, next) => {
  const id = req.params[paramName];
  if (!id?.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({ message: `Invalid ${paramName}` });
  }
  next();
};