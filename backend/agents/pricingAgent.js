const RFP = require("../models/RFP");
const SKU = require("../models/SKU");

// Synthetic test pricing (₹)
const TEST_PRICES = {
  "HT01": 5000,
  "IR02": 3000
};

// Assumed quantity
const DEFAULT_LENGTH_METERS = 1000;

async function runPricingAgent(rfpId) {
  const rfp = await RFP.findById(rfpId);
  const skus = await SKU.find();

  let pricedItems = [];
  let totalBidValue = 0;

  for (const product of rfp.products) {
    // Find best matching SKU again (simple reuse logic)
    let bestSKU = null;
    let bestScore = 0;

    for (const sku of skus) {
      let score = 0;
      const p = product.toLowerCase();

      if (p.includes(`${sku.voltage}kv`)) score += 0.3;
      if (p.includes(sku.insulation.toLowerCase())) score += 0.2;
      if (p.includes(sku.conductor.toLowerCase())) score += 0.1;
      if (p.includes(`${sku.section}`)) score += 0.2;
      if (p.includes("armour") && sku.armoured) score += 0.1;

      if (score > bestScore) {
        bestScore = score;
        bestSKU = sku;
      }
    }

    if (!bestSKU) continue;

    // Material cost
    const materialCost =
      bestSKU.pricePerMeter * DEFAULT_LENGTH_METERS;

    // Test cost
    let testCost = 0;
    for (const test of rfp.tests) {
      const code = test.split(" - ")[0];
      testCost += TEST_PRICES[code] || 0;
    }

    const totalPrice = materialCost + testCost;
    totalBidValue += totalPrice;

    pricedItems.push({
      rfpProduct: product,
      sku: bestSKU.name,
      quantityMeters: DEFAULT_LENGTH_METERS,
      materialCost,
      testCost,
      totalPrice
    });
  }

  rfp.status = "PRICED";
  await rfp.save();

  return {
    rfpTitle: rfp.title,
    pricedItems,
    totalBidValue
  };
}

module.exports = { runPricingAgent };
