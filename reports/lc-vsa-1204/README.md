# Liquidation Cascade — raw export

## Production SQL (только SELECT)

Время чтения БД: 2026-12-04T17:12:51.298767Z (SELECT now()) — 2026-12-04T17:18:08.654Z (последняя страница); отдельные SELECT-порции, не одна транзакция. JSON/JSONB сохранены полностью.

### Выгрузка таблиц

~~~sql
SELECT json_agg(to_jsonb(t))::text AS rows
FROM (
  SELECT * FROM liq_cascade_watch
  WHERE id > $1 AND id <= $2
  ORDER BY id LIMIT $3
) t;
-- $1 = предыдущий максимальный id (начало 0), $2 = 13513, $3 = 300; 46 страниц

SELECT json_agg(to_jsonb(t))::text AS rows
FROM (
  SELECT * FROM tracked_signals
  WHERE sentiment_key = $1 AND id > $2 AND id <= $3
  ORDER BY id LIMIT $4
) t;
-- $1 = 'liquidation_cascade', $2 = предыдущий максимальный id (начало 0),
-- $3 = 4117, $4 = 25; 27 страниц
-- Первый запрос этой формы использовал $4 = 100; итоговая выгрузка — 27 страниц по 25 строк.
~~~

### Остальные выполненные SELECT

~~~sql
SELECT 'liq_cascade_watch' AS source, count(*) AS rows FROM liq_cascade_watch;
SELECT 'tracked_signals' AS source, count(*) AS rows FROM tracked_signals WHERE sentiment_key = $1; -- $1='liquidation_cascade'
SELECT count(DISTINCT symbol) AS symbols, min(detected_at) AS first_detected_at, max(detected_at) AS last_detected_at FROM liq_cascade_watch;
SELECT count(*) FILTER (WHERE symbol IS NULL) AS null_symbols, count(*) FILTER (WHERE symbol IS NOT NULL AND symbol !~ '^[A-Z0-9]+-USDT$') AS invalid_symbols FROM liq_cascade_watch;
SELECT to_jsonb(s)::text AS raw_json FROM tracked_signals s WHERE sentiment_key=$1 ORDER BY id LIMIT 1; -- $1='liquidation_cascade'
SELECT entry_candle_analysis::text AS raw FROM tracked_signals WHERE id=$1; -- $1=827 (JSONB serialization check)
SELECT 'liq_cascade_watch' AS source, count(*) AS rows, max(id) AS max_id, min(detected_at) AS first_detected_at, max(detected_at) AS last_detected_at, count(*) FILTER (WHERE symbol !~ '^[A-Z0-9]+-USDT$') AS invalid_symbols FROM liq_cascade_watch UNION ALL SELECT 'tracked_signals', count(*), max(id), min(detected_at), max(detected_at), count(*) FILTER (WHERE symbol !~ '^[A-Z0-9]+-USDT$') FROM tracked_signals WHERE sentiment_key = $1; -- $1='liquidation_cascade'
SELECT DISTINCT symbol FROM liq_cascade_watch WHERE symbol IS NOT NULL ORDER BY symbol;
SELECT json_agg(symbol ORDER BY symbol)::text AS symbols FROM (SELECT DISTINCT symbol FROM liq_cascade_watch WHERE symbol IS NOT NULL) q;
SELECT table_name, column_name, ordinal_position FROM information_schema.columns WHERE table_schema = 'public' AND table_name IN ('liq_cascade_watch','tracked_signals') ORDER BY table_name, ordinal_position;
SELECT json_agg(column_name ORDER BY ordinal_position)::text AS cols FROM information_schema.columns WHERE table_schema='public' AND table_name='liq_cascade_watch';
SELECT json_agg(column_name ORDER BY ordinal_position)::text AS cols FROM information_schema.columns WHERE table_schema='public' AND table_name='tracked_signals';
SELECT json_agg(to_jsonb(t))::text AS rows FROM (SELECT * FROM liq_cascade_watch ORDER BY id LIMIT 2) t;
SELECT json_agg(to_jsonb(t))::text AS rows FROM (SELECT * FROM tracked_signals WHERE sentiment_key = $1 ORDER BY id LIMIT 1) t;
SELECT now() AS snapshot_at;
~~~

- LC-сигналы выбирались из tracked_signals без ограничения по статусу и времени.
- CoinGlass: production GET https://crypto-alt-bullet.replit.app/api/admin/cg-volume-history?symbol=SYMBOL&interval=1h&limit=4500; по одному запросу на символ, последовательно, пауза не менее 1 секунды.
- Заголовок X-Admin-Token использован из переменной окружения и не записывался в файлы. Запросов: 682.
- Незакрытые 1h-свечи исключены; time_ms нормализован к миллисекундам.
- CoinGlass buy/sell — агрегированный USD-объём; строки отсортированы по symbol, market и time_ms.

## Объём данных

Время чтения БД: 2026-12-04T17:12:51.298767Z — 2026-12-04T17:18:08.654Z. CoinGlass: 2026-12-04T17:18:53.851Z — 2026-12-04T17:57:16.111Z.

| Файл | Строк данных | Диапазон detected_at / time_ms |
|---|---:|---|
| watches.csv.gz | 13 513 | 2026-07-14T16:17:30.660Z — 2026-12-04T16:43:52.576Z |
| watches.jsonl.gz | 13 513 | 2026-07-14T16:17:30.660Z — 2026-12-04T16:43:52.576Z |
| lc_signals.csv.gz | 675 | 2026-07-21T06:57:36.348Z — 2026-12-03T06:25:23.330Z |
| lc_signals.jsonl.gz | 675 | 2026-07-21T06:57:36.348Z — 2026-12-03T06:25:23.330Z |
| coinglass_1h.csv.gz | 5185347 | futures 2026-05-31T06:00:00.000Z — 2026-12-04T16:00:00.000Z; spot 2026-05-31T06:00:00.000Z — 2026-12-04T16:00:00.000Z |

- CoinGlass rows: futures 2926849, spot 2258498.
- Символов в запросе: 682.
- Без данных CoinGlass на обоих рынках: `AGENCY-USDT`, `AGRIPPA-USDT`, `BATON-USDT`, `BEN-USDT`, `BREW-USDT`, `BUTTCOIN-USDT`, `EACC-USDT`, `FREEDOMMONEY-USDT`, `GAS-USDT`, `GSTOCK-USDT`, `HOOKED-USDT`, `INDEX-USDT`, `KIN-USDT`, `MOO-USDT`, `NCCOCOCOA2USD-USDT`, `NCSIEWY2USD-USDT`, `NCSKCDE2USD-USDT`, `NCSKRCAT2USD-USDT`, `NCSKSKHYP2USD-USDT`, `PI-USDT`, `TCC-USDT`, `TENDIES-USDT`, `TIMI-USDT`.
- Без CoinGlass futures: `AGENCY-USDT`, `AGRIPPA-USDT`, `BABYSHARK-USDT`, `BATON-USDT`, `BEN-USDT`, `BREW-USDT`, `BUTTCOIN-USDT`, `EACC-USDT`, `FREEDOMMONEY-USDT`, `GALA-USDT`, `GAS-USDT`, `GSTOCK-USDT`, `HOOKED-USDT`, `HUMA-USDT`, `INDEX-USDT`, `KIN-USDT`, `MOO-USDT`, `MUSEBOOK-USDT`, `NCCOCOCOA2USD-USDT`, `NCSIEWY2USD-USDT`, `NCSKCDE2USD-USDT`, `NCSKRCAT2USD-USDT`, `NCSKSKHYP2USD-USDT`, `OWL-USDT`, `PI-USDT`, `ST-USDT`, `SUP-USDT`, `TCC-USDT`, `TENDIES-USDT`, `TIMI-USDT`.
- Без CoinGlass spot: `10000NEX-USDT`, `4-USDT`, `AERGO-USDT`, `AGENCY-USDT`, `AGRIPPA-USDT`, `AGT-USDT`, `ANSEM-USDT`, `BATON-USDT`, `BEN-USDT`, `BNLIFE-USDT`, `BREW-USDT`, `BROCCOLIF3B-USDT`, `BULLA-USDT`, `BUTTCOIN-USDT`, `CLAUDIA-USDT`, `CLO-USDT`, `CZ-USDT`, `DCTY-USDT`, `EACC-USDT`, `EDGEX-USDT`, `FREEDOMMONEY-USDT`, `GAS-USDT`, `GENIUS-USDT`, `GENSYN-USDT`, `GRAMTON-USDT`, `GRT-USDT`, `GSTOCK-USDT`, `HAJIMI-USDT`, `HANA-USDT`, `HOOKED-USDT`, `HYPERLANE-USDT`, `INDEX-USDT`, `KIMCHI-USDT`, `KIN-USDT`, `LONGXIA-USDT`, `LYN-USDT`, `METEORA-USDT`, `MIHAO-USDT`, `MOO-USDT`, `NCCOCOCOA2USD-USDT`, `NCSIEWY2USD-USDT`, `NCSIKOSPI2USD-USDT`, `NCSKAAOI2USD-USDT`, `NCSKACHR2USD-USDT`, `NCSKAEHR2USD-USDT`, `NCSKALAB2USD-USDT`, `NCSKAMAT2USD-USDT`, `NCSKAMD2USD-USDT`, `NCSKAMDL2USD-USDT`, `NCSKAMKR2USD-USDT`, `NCSKANTHROPIC2USD-USDT`, `NCSKAPLD2USD-USDT`, `NCSKARM2USD-USDT`, `NCSKARQQ2USD-USDT`, `NCSKASTS2USD-USDT`, `NCSKASX2USD-USDT`, `NCSKAXTI2USD-USDT`, `NCSKBATL2USD-USDT`, `NCSKBB2USD-USDT`, `NCSKBBAI2USD-USDT`, `NCSKBE2USD-USDT`, `NCSKBMNR2USD-USDT`, `NCSKBOT2USD-USDT`, `NCSKBSP2USD-USDT`, `NCSKC2USD-USDT`, `NCSKCBRS2USD-USDT`, `NCSKCDE2USD-USDT`, `NCSKCIEN2USD-USDT`, `NCSKCIFR2USD-USDT`, `NCSKCLSK2USD-USDT`, `NCSKCOHR2USD-USDT`, `NCSKCRCL2USD-USDT`, `NCSKCRDO2USD-USDT`, `NCSKCRML2USD-USDT`, `NCSKCRWV2USD-USDT`, `NCSKDELL2USD-USDT`, `NCSKDNN2USD-USDT`, `NCSKDRAM2USD-USDT`, `NCSKENVX2USD-USDT`, `NCSKEOSE2USD-USDT`, `NCSKFLEX2USD-USDT`, `NCSKFLNC2USD-USDT`, `NCSKFLY2USD-USDT`, `NCSKFWDI2USD-USDT`, `NCSKGLW2USD-USDT`, `NCSKGOOGL2USD-USDT`, `NCSKHIMS2USD-USDT`, `NCSKHIVE2USD-USDT`, `NCSKHOOD2USD-USDT`, `NCSKHPE2USD-USDT`, `NCSKHPQ2USD-USDT`, `NCSKHYUNDAI2USD-USDT`, `NCSKIBMR2USD-USDT`, `NCSKINFQ2USD-USDT`, `NCSKINTC2USD-USDT`, `NCSKINTW2USD-USDT`, `NCSKIONQ2USD-USDT`, `NCSKIREN2USD-USDT`, `NCSKKEEL2USD-USDT`, `NCSKKIOXIA2USD-USDT`, `NCSKKLAC2USD-USDT`, `NCSKKOPN2USD-USDT`, `NCSKKORU2USD-USDT`, `NCSKLITE2USD-USDT`, `NCSKLRCX2USD-USDT`, `NCSKLUNR2USD-USDT`, `NCSKLWLG2USD-USDT`, `NCSKMARA2USD-USDT`, `NCSKMP2USD-USDT`, `NCSKMRVL2USD-USDT`, `NCSKMSTR2USD-USDT`, `NCSKMU2USD-USDT`, `NCSKMUU2USD-USDT`, `NCSKMVLL2USD-USDT`, `NCSKNASA2USD-USDT`, `NCSKNBIS2USD-USDT`, `NCSKNETFLIX2USD-USDT`, `NCSKNOK2USD-USDT`, `NCSKON2USD-USDT`, `NCSKONDS2USD-USDT`, `NCSKORCL2USD-USDT`, `NCSKOSCR2USD-USDT`, `NCSKOUST2USD-USDT`, `NCSKPL2USD-USDT`, `NCSKPURR2USD-USDT`, `NCSKQBTS2USD-USDT`, `NCSKQCOM2USD-USDT`, `NCSKQNT2USD-USDT`, `NCSKQS2USD-USDT`, `NCSKQUBT2USD-USDT`, `NCSKRAM12USD-USDT`, `NCSKRCAT2USD-USDT`, `NCSKRDDT2USD-USDT`, `NCSKRDW2USD-USDT`, `NCSKRGTI2USD-USDT`, `NCSKRIVN2USD-USDT`, `NCSKRKLB2USD-USDT`, `NCSKSAMSUNG2USD-USDT`, `NCSKSECZ2USD-USDT`, `NCSKSIDU2USD-USDT`, `NCSKSIMO2USD-USDT`, `NCSKSKHYNIX2USD-USDT`, `NCSKSKHYP2USD-USDT`, `NCSKSMCI2USD-USDT`, `NCSKSMMT2USD-USDT`, `NCSKSMR2USD-USDT`, `NCSKSNDK2USD-USDT`, `NCSKSNXX2USD-USDT`, `NCSKSOXL2USD-USDT`, `NCSKSOXS12USD-USDT`, `NCSKSOXX2USD-USDT`, `NCSKSPCE2USD-USDT`, `NCSKSPCH2USD-USDT`, `NCSKSPCX2USD-USDT`, `NCSKSTX2USD-USDT`, `NCSKTEAM2USD-USDT`, `NCSKTER2USD-USDT`, `NCSKTQQQ2USD-USDT`, `NCSKUMAC2USD-USDT`, `NCSKUMC2USD-USDT`, `NCSKUSAR2USD-USDT`, `NCSKVCX2USD-USDT`, `NCSKVRT2USD-USDT`, `NCSKWDC2USD-USDT`, `NCSKWULF2USD-USDT`, `NULLMASK-USDT`, `PAPER-USDT`, `PHAROS-USDT`, `PI-USDT`, `PLAYSOUT-USDT`, `PREDICT-USDT`, `PURR-USDT`, `SPORTFUN-USDT`, `STAR-USDT`, `TCC-USDT`, `TENDIES-USDT`, `TIMI-USDT`, `TRUTH-USDT`, `VELODROME-USDT`, `WHITEWHALE-USDT`.
- Ошибки запросов CoinGlass: нет.
- Watches-файлы содержат все 33 колонки; LC-сигналы — все 189 колонок. JSON/JSONB в CSV сериализованы JSON-текстом; JSONL содержит полные строки таблиц.

## BingX 15m окна для watches

- Срез свечей: `2026-12-05T02:58:22.099Z`; открытая на момент среза 15m-свеча исключена.
- Источник: все 13 513 строк `watches.csv.gz`; исключены 68 строк `BTC-USDT` и 1 069 строк с префиксом `NC`. Осталось 12 376 окон, 555 символов.
- Окно: от `detected_at − 2 ч` до `detected_at + 6 ч`; включены 15m свечи, время открытия которых попадает в это окно.
- Из локального BingX-кэша использовано 299 241 уникальная нужная свеча; публичный API добавил 23 834. Пробелы запрашивались объединённо по символу и странице максимум в 1 000 баров: 891 группа запросов к `https://open-api.bingx.com/openApi/swap/v3/quote/klines` (`interval=15m`).
- `bingx_15m_windows.csv.gz`: 323 529 строк данных; 2 248 окон без свечей; колонки `watch_id,symbol,time_ms,open,high,low,close,volume`.
- 53 группы запросов завершились ошибкой `109418` (символ недоступен/offline): `AERGO-USDT` (1), `AGENCY-USDT` (2), `AGI-USDT` (1), `ARGUS-USDT` (1), `BABYSHARK-USDT` (1), `BASECAT-USDT` (1), `BREW-USDT` (1), `BUTTCOIN-USDT` (1), `CATE-USDT` (1), `CZ-USDT` (1), `DRV-USDT` (1), `EACC-USDT` (1), `EPIC-USDT` (3), `FONE-USDT` (1), `FREEDOMMONEY-USDT` (1), `GSTOCK-USDT` (2), `HOOKED-USDT` (1), `INDEX-USDT` (1), `KIN-USDT` (1), `LAPTOP-USDT` (2), `MOO-USDT` (1), `MUSEBOOK-USDT` (2), `OWL-USDT` (1), `PAPER-USDT` (1), `PTB-USDT` (6), `PURR-USDT` (2), `ST-USDT` (1), `STG-USDT` (1), `STORJ-USDT` (1), `SUP-USDT` (1), `TCC-USDT` (1), `TENDIES-USDT` (1), `TIMI-USDT` (1), `VANRY-USDT` (2), `VELODROME-USDT` (3), `WHITEWHALE-USDT` (1), `ZCAT-USDT` (2). Семь групп сначала вернули `100410`; повторные последовательные запросы также вернули `109418`.
