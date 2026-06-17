const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 5000;

app.use(express.static("public"));

app.get("/api/global", async (req, res) => {
  try {

    const response = await axios.get(
      "https://disease.sh/v3/covid-19/all"
    );

    res.json(response.data);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Failed to fetch COVID data"
    });

  }
});


app.get("/api/country/:country", async (req, res) => {

  try {

    const country = req.params.country;

    const response = await axios.get(
      `https://disease.sh/v3/covid-19/countries/${country}`
    );

    res.json(response.data);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Country not found"
    });

  }

});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});