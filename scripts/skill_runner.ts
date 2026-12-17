import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
