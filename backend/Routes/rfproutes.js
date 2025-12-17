const express = require("express");
const router = express.Router();

const RFP = require("../models/RFP");
const { scanRFPs } = require("../agents/salesAgent");
const { runTechnicalAgent } = require("../agents/TechnicalAgent");
const { runPricingAgent } = require("../agents/pricingAgent");
const { runMasterAgent } = require("../agents/masterAgent");

router.get("/", async (req, res) => {
  res.json(await RFP.find());
});

router.get("/scan", async (req, res) => {
  res.json(await scanRFPs());
});

router.get("/:id/technical", async (req, res) => {
  res.json(await runTechnicalAgent(req.params.id));
});


router.get("/:id/pricing", async (req, res) => {
  const result = await runPricingAgent(req.params.id);
  res.json(result);
});


router.get("/:id/run", async (req, res) => {
  const result = await runMasterAgent(req.params.id);
  res.json(result);
});






module.exports = router;

