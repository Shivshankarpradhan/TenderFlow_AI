const fs = require("fs");
const path = require("path");
const cheerio = require("cheerio");
const RFP = require("../models/RFP");

async function scanRFPs() {
  const filePath = path.join(__dirname, "../sample_rfps/rfp1.html");
  const html = fs.readFileSync(filePath, "utf8");
  const $ = cheerio.load(html);

  const title = $("h1").text();
  const submissionDate = $("#dueDate").text();

  const products = [];
  $("ul.products li").each((i, el) => products.push($(el).text()));

  const tests = [];
  $("ul.tests li").each((i, el) => tests.push($(el).text()));

  await RFP.create({
    title,
    submissionDate,
    products,
    tests,
    status: "NEW"
  });

  return { message: "Sales Agent: RFPs scanned successfully" };
}

module.exports = { scanRFPs };
