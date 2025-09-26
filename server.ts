import express from "express";
import { applyMiddlewares } from "./middleware/global";
import router from "./routes";

const app = express();
const port = process.env.PORT;

applyMiddlewares(app);
app.use("/api", router);

app.listen(port, () => {
  console.log(`Server listen on ${port}`);
});

export default app;
