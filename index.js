const express = require("express");
const cors = require("cors");
const siswaRoute = require("./routes/siswaRoute");
const PORT = 5000;

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api", siswaRoute);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
