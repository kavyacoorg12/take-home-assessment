import express from "express";
import usageRoutes from "./routes/usageRoutes.js";

const app = express();
app.use("/api/usage", usageRoutes);
const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});

