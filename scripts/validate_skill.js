#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-market-intelligence",
  "title": "AI Market Intelligence - Synthesize industry and macro market developments | Tổng hợp diễn biến thị trường theo ngành",
  "description": "Synthesize industry and macro market developments. Tổng hợp diễn biến thị trường theo ngành. Target: Managers, Investors / Nhà quản lý, nhà đầu tư.",
  "prompts": [
    "Khi cần bản tin tổng hợp diễn biến thị trường định kỳ (tuần/tháng/quý) cho một ngành cụ thể tại Việt Nam hoặc khu vực SEA",
    "Khi cần đánh giá tác động của chính sách pháp lý mới, biến động vĩ mô hoặc dịch chuyển hành vi người tiêu dùng lên mô hình kinh doanh",
    "Khi cần phân tích cấu trúc hấp dẫn của ngành bằng PESTEL và Porter's Five Forces trước khi ra quyết định đầu tư hoặc mở rộng thị trường"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
