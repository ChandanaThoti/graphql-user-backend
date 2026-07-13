import express, { Request, Response } from "express";
import { graphqlHTTP } from "express-graphql";
import cors from "cors";
import schema from "./schema/userSchema";
import resolvers from "./resolver/userResolver";


const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());
app.get("/", (req: Request, res: Response) => {
  res.send("This is from Todo List");
});
app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    rootValue: resolvers,
    graphiql: true,
  })
);

app.listen(PORT, () => {
  console.log("Server listening at", PORT);
});

export default app;