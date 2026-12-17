# AI Market Intelligence

> **EN:** Synthesize industry and macro market developments | **VI:** Tổng hợp diễn biến thị trường theo ngành
> **Target Users / Đối tượng:** Managers, Investors / Nhà quản lý, nhà đầu tư | **Group:** Có thể thu phí | **Categories:** `New Skills, Marketing, Data & Analytics`

Synthesize industry and macro market developments. Tổng hợp diễn biến thị trường theo ngành.

---

## When to Use / Khi nào sử dụng

- Khi cần bản tin tổng hợp diễn biến thị trường định kỳ (tuần/tháng/quý) cho một ngành cụ thể tại Việt Nam hoặc khu vực SEA.
- Khi cần đánh giá tác động của chính sách pháp lý mới, biến động vĩ mô hoặc dịch chuyển hành vi người tiêu dùng lên mô hình kinh doanh.
- Khi cần phân tích cấu trúc hấp dẫn của ngành bằng PESTEL và Porter's Five Forces trước khi ra quyết định đầu tư hoặc mở rộng thị trường.
- Khi cần ước lượng và phân rã động lực tăng trưởng TAM/SAM/SOM từ dữ liệu thứ cấp có trích dẫn nguồn.
- Khi cần lập danh mục chỉ báo cảnh báo sớm (Watchlist) để theo dõi rủi ro ngành trong 6-12 tháng tới.

## Workflow / Quy trình thực hiện

1. Quét tín hiệu vĩ mô & Ngành (Macro & Sector Signals)
2. Phân tích PESTEL (Bối cảnh Việt Nam / SEA)
3. Đánh giá cấu trúc ngành theo Porter's Five Forces
4. Đánh giá động lực tăng trưởng TAM / SAM
5. Xếp hạng độ tin cậy & Tổng hợp khuyến nghị điều hành

## Inside This Skill / Tài liệu bên trong

- [skills/ai-market-intelligence/SKILL.md](./skills/ai-market-intelligence/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-market-intelligence/references/templates.md](./skills/ai-market-intelligence/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-market-intelligence.git
```

### Antigravity (Plugin)
Copy `ai-market-intelligence/` into your plugins directory / Chép thư mục `ai-market-intelligence/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-market-intelligence\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-market-intelligence/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-market-intelligence/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-market-intelligence/SKILL.md` and bilingual templates in `skills/ai-market-intelligence/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Khi cần bản tin tổng hợp diễn biến thị trường định kỳ (tuần/tháng/quý) cho một ngành cụ thể tại Việt Nam hoặc khu vực SEA"*
- *"Khi cần đánh giá tác động của chính sách pháp lý mới, biến động vĩ mô hoặc dịch chuyển hành vi người tiêu dùng lên mô hình kinh doanh"*
- *"Khi cần phân tích cấu trúc hấp dẫn của ngành bằng PESTEL và Porter's Five Forces trước khi ra quyết định đầu tư hoặc mở rộng thị trường"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
