import app from "./app";

const PORT = process.env.PORT || 3001;

app.listen(prompt, () => {
  console.log(`Server is running at PORT ${PORT}`);
});
