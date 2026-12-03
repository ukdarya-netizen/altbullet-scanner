# Stealth 1H study — исходные данные

- Срез: `2026-12-03T12:36:51.492000Z` UTC.
- Символы: объединение из `reports/ib-raw-1129/bingx_15m.csv.gz` и `reports/stealth-live-1203/tracked_signals.csv`; всего 564.
- Окно 15m и CoinGlass: `2026-10-20T00:00:00Z` — срез.
- Окно BingX 1d: 700 календарных дней, `2025-01-03T00:00:00Z` — срез.
- CSV `time` — Unix milliseconds. Число строк указано без заголовка.

## Файлы

| Файл | Строк данных | Символов с данными | Диапазон фактических `time` | Примечание |
|---|---:|---:|---|---|
| `bingx_1d.csv.gz` | 274,666 | 564 | 2025-01-03T00:00:00.000Z — 2026-12-03T00:00:00.000Z | Публичный BingX API и локальные кэш-строки. |
| `bingx_15m.csv.gz` | 2,340,961 | 564 | 2026-10-20T00:00:00.000Z — 2026-12-03T12:15:00.000Z | Исходная выгрузка, кэши и публичный BingX API для недостающих диапазонов. |
| `coinglass_futures_15m.csv.gz` | 1,543,839 | 557 | 2026-10-20T00:00:00.000Z — 2026-11-28T06:00:00.000Z | `volume_usd`, `buy`, `sell` сохранены как в источнике; пустой `volume_usd` не вычислялся. |
| `coinglass_spot_15m.csv.gz` | 1,387,763 | 491 | 2026-10-20T00:00:00.000Z — 2026-11-28T04:00:00.000Z | `volume_usd`, `buy`, `sell` сохранены как в источнике; пустой `volume_usd` не вычислялся. |
| `coinglass_oi_15m.csv.gz` | 1,366,567 | 547 | 2026-10-20T00:00:00.000Z — 2026-11-27T11:00:00.000Z | 15m: 1,240,433; часовой fallback: 126,134; строка содержит `interval`. |

| `bingx_request_manifest.csv.gz` | 1,151 | — | — | Все уникальные наборы BingX-параметров: символ, интервал, `startTime`, `endTime`, лимит, строки ответа, записанные попытки, ошибка. |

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
- Более поздних строк CoinGlass в локальных кэшах нет. CoinGlass-запросы не выполнялись: в текущем production-коде нет read-only маршрута для полной агрегированной 15m истории futures, spot и OI; доступные диагностические маршруты не возвращают требуемый набор/диапазон. Запросов CoinGlass из dev не было.

## Выполненные запросы

- BingX public endpoint: `GET https://open-api.bingx.com/openApi/swap/v3/quote/klines`, без ключа.
- `1d`: 564 уникальных параметра, `interval=1d`, `limit=1000`, `startTime=1735862400000`, `endTime=1796301411492`; ответами получено 273,702 строк свечей.
- `15m`: 587 уникальных параметров для пропущенных диапазонов, `interval=15m`, `limit=1000`; точные symbol/startTime/endTime приведены в `bingx_request_manifest.csv.gz`; ответами получено 274,763 строк свечей.
- Всего: 1,151 уникальный набор параметров; сумма `attempts_logged` в манифесте — 1,430. В первом процессе 74 отсутствовавших в сохранённом журнале диапазона были выполнены повторно; запросы со сбоями повторялись, успешные дубли удалены при объединении. Запрос ZRO-USDT 1d повторён для восстановления 101 строки ответа, не попавшей в промежуточный файл.
- Ошибка BingX `109418` (символ offline): 1d — 21 ответов, 15m — 44 ответов; 21 символов: `4STOCK-USDT`, `AGI-USDT`, `AGRIPPA-USDT`, `AMEMECOIN-USDT`, `BATON-USDT`, `BEN-USDT`, `BIKETYSON-USDT`, `BUN-USDT`, `CATE-USDT`, `CLAUDIA-USDT`, `DOPE-USDT`, `FTR-USDT`, `GANG-USDT`, `HOOKED-USDT`, `JAGENT-USDT`, `KIMCHI-USDT`, `KNOTS-USDT`, `KNTQ-USDT`, `KOR-USDT`, `NEARKAT-USDT`, `SI-USDT`.
- CoinGlass: 0 запросов.
- SQL: запросов к БД не выполнялось.

## Источники

- BingX 15m: `reports/ib-raw-1129`, `reports/.cache`, `reports/.cache-ib`, `reports/.cache/abneon-final-1128/bingx`; публичный BingX API — для недостающих диапазонов.
- BingX 1d: локальные `*_1d.json` и публичный BingX API.
- CoinGlass futures/spot: `reports/ib-raw-1129`, `reports/.cache`, `reports/.cache-ib`, `reports/.cache/abneon-final-1128/coinglass`.
- CoinGlass OI: `*_cg15m_oi.json`; для часов без 15m-строк использован кэш `*_cg2_oi.json` с шагом 1h. `raw_json` сохраняет исходный элемент.
