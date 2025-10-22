const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.get("/api/data", (req, res) => {
  res.json({ message: "This is some sample data from the server!" });
});

app.get("/api/username", async (req, res) => {
  try {
    const username = await axios.get(
      "http://127.0.0.1:8200/v1/username/data/user",
      {
        headers: {
          "X-Vault-Token": "s.FFBUjmzUZgG60XJGTK5isV3w",
        },
      }
    );
    console.log(username.data, "username");
    res.json(username.data);
  } catch (error) {
    console.log("Error:", error.message);
    if (error.response) {
      console.log("Response Error Data:", error.response.data);
    }
    res
      .status(500)
      .json({ error: "An error occurred while fetching the username." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
