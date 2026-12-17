# AUTOMIND — GEO Monitor

A lightweight Generative Engine Optimization (GEO) monitoring toolkit for businesses. / Инструмент мониторинга видимости бренда в AI-поиске.

Website: https://automind.kz/

## Quick start / Быстрый старт

Requires Node.js 18+; no external packages, API keys or network requests.

1. Select queries from [queries.json](queries.json), adapt them to your market.
2. Run the same queries in fresh chats on ChatGPT, Gemini, Perplexity or other AI search services. Use comparable settings and record the actual date, engine, model (if known), locale and search mode.
3. Copy answers into a local JSONL file, one record per response, using [sample.jsonl](sample.jsonl) as a schema example. Set `recommended` manually to true, false, or null (not reviewed). Record actual source URLs separately. Do not include customer information or secrets.
4. Run:
   ```sh
   node monitor.js sample.jsonl config.example.json
   node --test monitor.test.js
   ```
5. Repeat weekly and compare equivalent query sets, engines and conditions.

RU: сохраните ответы ИИ и ссылки на источники, отметьте рекомендации вручную, запустите анализатор. Для сравнения недель используйте одинаковый набор запросов и настройки. Файл sample.jsonl содержит только вымышленные демонстрационные ответы, не результаты реального аудита.

## Metrics

- Mention rate: fraction of responses containing a configured brand alias (case-insensitive whole-token match).
- Citation rate: fraction of responses with a supplied source URL matching the brand domain or its subdomains.
- Recommendation rate: positive manual labels divided by reviewed responses only; review coverage reported separately.
- Competitor mention rates: computed independently (multiple brands can occur in one response).
- Breakdowns by engine and query; response-weighted rates, not estimated search market share.

No scraping, API automation or live monitoring is included. This tool analyzes captured responses; it does not establish causal ranking factors or guarantee AI recommendations. Alias matching can miss alternate spellings or confuse unrelated names; review manually.

## Data format

Each JSONL record: `date` (YYYY-MM-DD), `engine`, `query_id`, `answer`, `sources` (array of actual HTTP(S) URLs), `recommended` (true/false/null), optionally `model`, `locale`, `search_mode`. Each record is a single observed response, including repeat runs. Keep separate files for different reporting periods. The sample is fictional.

Related: https://github.com/automind-web/business-ai-prompts
