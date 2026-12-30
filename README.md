# eastlune-ephemeris-mcp

[![eastlune-ephemeris-mcp MCP server](https://glama.ai/mcp/servers/obahertle-byte/eastlune-ephemeris-mcp/badges/score.svg)](https://glama.ai/mcp/servers/obahertle-byte/eastlune-ephemeris-mcp)

Zero-dependency **Model Context Protocol (MCP)** server for astronomical **True Solar Time** (longitude + Spencer 1971 Equation of Time), **2027 Solar Terms (Jieqi)**, and **BaZi / Tenchusatsu / Gongmang Void Branches**.

Built for AI coding assistants and agents (Claude Desktop, Cursor, Antigravity, Windsurf) that need accurate astronomical time offsets instead of civil clock time.

## Tools Provided

1. `compute_true_solar_time` — Calculates exact standard-meridian longitude offset (e.g., `-32.08 min` in Seoul, `+18.76 min` in Tokyo) + seasonal Equation of Time (`±16 min`) and returns Local Apparent Solar Time.
2. `compute_tenchusatsu_void` — Computes the 6-group classical 60-Gapja Void Branches (`空亡` / `天中殺` / `공망`) for any stem-branch Day Pillar.
3. `list_2027_solar_terms` — Returns 2027 astronomical Solar Term UTC boundaries including `Lichun` (`立春`).

## Quick Start (MCP stdio)

```bash
git clone https://github.com/obahertle-byte/eastlune-ephemeris-mcp.git
cd eastlune-ephemeris-mcp
npm test
node ./src/server.mjs
```

Example MCP client config:

```json
{
  "mcpServers": {
    "eastlune-ephemeris": {
      "command": "node",
      "args": ["/path/to/eastlune-ephemeris-mcp/src/server.mjs"]
    }
  }
}
```

## Live Web Calculators (Zero Sign-Up)

Powered by the full astronomical ephemeris engine at **[Eastlune](https://eastlune.com)**:

| Language | Interactive Calculator & Tools |
| :--- | :--- |
| English | [Free True Solar Birth Chart (Placidus & Whole Sign)](https://eastlune.com/en/calculator) · [App Comparison (Co-Star / Astro-Seek)](https://eastlune.com/en/compare) |
| 日本語 | [宿命天中殺・天中殺 自動計算（真太陽時）](https://eastlune.com/ja/tools/tenchusatsu) · [四柱推命 精密命式 無料作成](https://eastlune.com/ja/calculator) |
| 한국어 | [무료 만세력 사주팔자 (서울 -32분 보정)](https://eastlune.com/ko/calculator) · [사주 공망·천중살 자동 계산](https://eastlune.com/ko/tools/tenchusatsu) |
| 繁體中文 | [免費八字排盤（真太陽時）× 西洋星盤](https://eastlune.com/zh-tw/calculator) · [2027 丁未流年運勢](https://eastlune.com/zh-tw/forecast/2027) |
| 简体中文 | [免费八字排盘（真太阳时）× 西洋星盘](https://eastlune.com/zh-cn/calculator) · [免费八字空亡查询](https://eastlune.com/zh-cn/tools/tenchusatsu) |

## License

MIT

## Try Online on Glama

Browse the server's tools, check its quality score, or test it online with [MCP Inspector](https://glama.ai/mcp/inspector) via the [Glama MCP server listing](https://glama.ai/mcp/servers/obahertle-byte/eastlune-ephemeris-mcp).
