// Lightweight response compression without adding the full `compression` package
// (For production, prefer: npm install compression, then app.use(compression()))
export const setCacheHeaders = (req, res, next) => {
  if (req.method === "GET") {
    res.set("Cache-Control", "private, max-age=30"); // client-side caching for GET requests
  }
  next();
};