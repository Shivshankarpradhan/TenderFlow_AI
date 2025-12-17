const RFP = require("../models/RFP");
const { runTechnicalAgent } = require("./TechnicalAgent");
const { runPricingAgent } = require("./pricingAgent");

async function runMasterAgent(rfpId) {
  // Step 1: Fetch RFP
  const rfp = await RFP.findById(rfpId);

  // Step 2: Technical matching
  const technicalResult = await runTechnicalAgent(rfpId);

  // Step 3: Pricing
  const pricingResult = await runPricingAgent(rfpId);

  // Step 4: Final response collation
  return {
    rfpTitle: rfp.title,
    submissionDate: rfp.submissionDate,
    technicalEvaluation: technicalResult,
    pricingEvaluation: pricingResult.pricedItems,
    totalBidValue: pricingResult.totalBidValue,
    finalStatus: "READY_TO_SUBMIT"
  };
}

module.exports = { runMasterAgent };
