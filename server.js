const express = require("express");

const marketRoutes = require("./routes/marketRoutes");
const signalRoutes = require("./routes/signalRoutes");
const portfolioRoutes = require("./routes/portfolioRoutes");
const sentimentRoutes = require("./routes/sentimentRoutes");
const optionsRoutes = require("./routes/optionsRoutes");
const scanRoutes = require("./routes/scanRoutes");
const heatmapRoutes = require("./routes/heatmapRoutes");

const app = express();

app.use(express.json());

app.use("/market", marketRoutes);
app.use("/signal", signalRoutes);
app.use("/portfolio", portfolioRoutes);
app.use("/sentiment", sentimentRoutes);
app.use("/options", optionsRoutes);
app.use("/scan", scanRoutes);
app.use("/heatmap", heatmapRoutes);

app.get("/", (req, res) => {
  res.send("IndiaQuant MCP Server Running");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});