const RFP = require("../models/RFP");
const SKU = require("../models/SKU");

function calculateScore(product, sku) {
  let score = 0;
  if (product.includes(`${sku.voltage}kV`)) score += 0.3;
  if (product.includes(sku.insulation)) score += 0.2;
  if (product.includes(sku.conductor)) score += 0.1;
  if (product.includes(`${sku.section}`)) score += 0.2;
  if (product.toLowerCase().includes("armour") && sku.armoured) score += 0.1;
  return score;
}

async function runTechnicalAgent(rfpId) {
  const rfp = await RFP.findById(rfpId);
  const skus = await SKU.find();

  const output = [];

  for (const product of rfp.products) {
    let bestSKU = null;
    let bestScore = 0;

    for (const sku of skus) {
      const score = calculateScore(product, sku);
      if (score > bestScore) {
        bestScore = score;
        bestSKU = sku;
      }
    }

    output.push({
      rfpProduct: product,
      recommendedSKU: bestSKU?.name || "No Match",
      score: bestScore
    });
  }

  rfp.status = "TECH_MATCHED";
  await rfp.save();

  return output;
}

module.exports = { runTechnicalAgent };
