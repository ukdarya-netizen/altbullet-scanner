# Stealth 1H study — исходные данные

- Срез свечей BingX: `2026-12-03T14:10:38.210Z` UTC.
- Символы: объединение из `reports/ib-raw-1129/bingx_15m.csv.gz` и `reports/stealth-live-1203/tracked_signals.csv`; всего 564.
- Окно 15m и CoinGlass: `2026-10-20T00:00:00Z` — срез.
- Окно BingX 1d: 700 календарных дней, `2025-01-03T00:00:00Z` — срез.
- CSV `time` — Unix milliseconds. Строки ниже указаны без заголовка.

## Файлы

| Файл | Строк данных | Символов с данными | Диапазон фактических `time` | Примечание |
|---|---:|---:|---|---|
| `bingx_1d.csv.gz` | 274,666 | 564 | 2025-01-03T00:00:00.000Z — 2026-12-03T00:00:00.000Z | Составлено из указанной выгрузки, кэша и публичного API. |
| `bingx_15m.csv.gz` | 2,344,219 | 564 | 2026-10-20T00:00:00.000Z — 2026-12-03T13:45:00.000Z | Составлено из указанной выгрузки, кэша и публичного API. |
| `coinglass_futures_15m.csv.gz` | 1,543,839 | 557 | 2026-10-20T00:00:00.000Z — 2026-11-28T06:00:00.000Z | `volume_usd`, `buy`, `sell` сохранены как в источнике; пустой `volume_usd` не вычислялся. |
| `coinglass_spot_15m.csv.gz` | 1,387,763 | 491 | 2026-10-20T00:00:00.000Z — 2026-11-28T04:00:00.000Z | `volume_usd`, `buy`, `sell` сохранены как в источнике; пустой `volume_usd` не вычислялся. |
| `coinglass_oi_15m.csv.gz` | 1,366,567 | 547 | 2026-10-20T00:00:00.000Z — 2026-11-27T11:00:00.000Z | 15m: 1,240,433; hourly fallback: 126,134; `interval` field. |
| `bingx_request_manifest.csv.gz` | 2,237 | — | — | Уникальные запросы BingX и ответы. |

## Символы без данных в итоговом файле

- BingX 1d: нет.
- BingX 15m: нет.
- CoinGlass futures 15m: `BATON-USDT`, `DOPE-USDT`, `HOOKED-USDT`, `KNTQ-USDT`, `KOR-USDT`, `NIULAI-USDT`, `PI-USDT`.
- CoinGlass spot 15m: `10000NEX-USDT`, `4-USDT`, `AEONBSC-USDT`, `AGRIPPA-USDT`, `AGT-USDT`, `AMEMECOIN-USDT`, `ANSEM-USDT`, `BATON-USDT`, `BEN-USDT`, `BIKETYSON-USDT`, `BITLIGHT-USDT`, `BNLIFE-USDT`, `BROCCOLIF3B-USDT`, `BULLA-USDT`, `BUN-USDT`, `CHOO-USDT`, `CITREA-USDT`, `CLAUDIA-USDT`, `CLO-USDT`, `CYBERLEEK-USDT`, `DACITY-USDT`, `DACITYCOIN-USDT`, `DATANETWORK-USDT`, `DCTY-USDT`, `DOPE-USDT`, `EDGEX-USDT`, `FIGHTID-USDT`, `FIONA-USDT`, `FLOAT-USDT`, `FTR-USDT`, `GANG-USDT`, `GATO-USDT`, `GENSYN-USDT`, `GMBSC-USDT`, `GRAMTON-USDT`, `GTA6-USDT`, `HAJIMI-USDT`, `HOOKED-USDT`, `HYPERLANE-USDT`, `JACKET-USDT`, `JAGENT-USDT`, `KIMCHI-USDT`, `KNOTS-USDT`, `KNTQ-USDT`, `KOR-USDT`, `LONGXIA-USDT`, `LYN-USDT`, `METEORA-USDT`, `MIHAO-USDT`, `MONAD-USDT`, `MONTRA-USDT`, `NEARKAT-USDT`, `NIUBI-USDT`, `NIULAI-USDT`, `NOMINA-USDT`, `NULLMASK-USDT`, `OPENEDEN-USDT`, `OPENLEDGER-USDT`, `PHAROS-USDT`, `PI-USDT`, `PLAYSOUT-USDT`, `PREDICT-USDT`, `PRIORS-USDT`, `PUSSY-USDT`, `REDSTONE-USDT`, `SPACECOIN-USDT`, `SPORTFUN-USDT`, `STAR-USDT`, `TRUMPSOL-USDT`, `TRUTH-USDT`, `VEIL-USDT`, `VRAX-USDT`, `WOTAMALAILE-USDT`.
- CoinGlass OI: `AEONBSC-USDT`, `BIKETYSON-USDT`, `CITREA-USDT`, `DACITYCOIN-USDT`, `DATANETWORK-USDT`, `FIGHTID-USDT`, `FIONA-USDT`, `GENSYN-USDT`, `GRAMTON-USDT`, `JACKET-USDT`, `M-USDT`, `MONTRA-USDT`, `NOMINA-USDT`, `OPENEDEN-USDT`, `PI-USDT`, `SPACECOIN-USDT`, `XCN-USDT`.

## CoinGlass: покрытие

- Последняя строка futures 15m: `2026-11-28T06:00:00.000Z` UTC.
- Последняя строка spot 15m: `2026-11-28T04:00:00.000Z` UTC.
- Последняя строка OI: `2026-11-27T11:00:00.000Z` UTC.
- Более поздних строк CoinGlass в кэшах нет. CoinGlass-запросы не выполнялись: в текущем production-коде нет read-only маршрута для полной агрегированной 15m истории futures, spot и OI; диагностические маршруты не возвращают требуемый набор/диапазон. Локальных/dev-запросов CoinGlass не было.

## Выполненные запросы

- BingX public endpoint: `GET https://open-api.bingx.com/openApi/swap/v3/quote/klines`, без ключа.
- Полная история `1d`: 564 запроса, `limit=1000`, `startTime=1735862400000`, `endTime=1796301411492`. Ответ: 273,702 строки свечей.
- Текущая свеча `1d`: 543 запросов для доступных символов; `startTime=1796256000000`, `endTime=1796307038210`. Ответы — 543 строк.
- Пропуски `15m`: 587 первоначальных диапазонов; последующее обновление хвоста — 543 запросов. Лимит каждого — 1000; точные параметры всех запросов в `bingx_request_manifest.csv.gz`.
- Всего: 2,237 уникальных наборов параметров; сумма `attempts_logged`: 2,546.
- BingX code `109418` (offline): первоначально 1d — 21 и 15m — 44 ответов по 21 символу: `4STOCK-USDT`, `AGI-USDT`, `AGRIPPA-USDT`, `AMEMECOIN-USDT`, `BATON-USDT`, `BEN-USDT`, `BIKETYSON-USDT`, `BUN-USDT`, `CATE-USDT`, `CLAUDIA-USDT`, `DOPE-USDT`, `FTR-USDT`, `GANG-USDT`, `HOOKED-USDT`, `JAGENT-USDT`, `KIMCHI-USDT`, `KNOTS-USDT`, `KNTQ-USDT`, `KOR-USDT`, `NEARKAT-USDT`, `SI-USDT`. Эти 21 символа не запрашивались повторно при обновлении; их строки могут быть неполными. Новых ошибок обновления — 0.
- В первом процессе часть ответов отсутствовала в сохранённом журнале; 74 параметрических набора были повторены, успешные дубли удалены. ZRO-USDT 1d повторён для восстановления пропущенных строк.
- CoinGlass: 0 запросов. SQL: 0 запросов.

## Источники

- BingX 15m: `reports/ib-raw-1129`, локальные кэши и публичный BingX API.
- BingX 1d: `*_1d.json` caches, полная история и обновление текущего дневного бара через публичный API.
- CoinGlass futures/spot: `reports/ib-raw-1129`, `reports/.cache`, `reports/.cache-ib`, `reports/.cache/abneon-final-1128/coinglass`.
- CoinGlass OI: `*_cg15m_oi.json`; в часах без 15m-строк — кэш `*_cg2_oi.json` с часовым шагом; `raw_json` содержит исходный элемент.
