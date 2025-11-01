import express from "express";
import router from "./route/bookRouter.js";

const app = express();
const PORT = 9000;
app.use(express.json());

app.use("/books", router);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
