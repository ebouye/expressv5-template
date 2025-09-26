import app from "./app";

const server = app;
const port = process.env.PORT;

server.listen(port, () => {
  console.log(`Server listen on ${port}`);
});
