import express from "express";
import { createHandler } from "graphql-http/lib/use/express";
import schema from "@/graphql";
import cors from "cors";
const app = express();

app.use(
  "/graphql",
  createHandler({
    schema: schema,
  }),
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/graphql`);
});
