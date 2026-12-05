// ── Справочник паттернов — публичное описание ─────────────────────────────────
// Здесь описывается рыночная идея, а не формула срабатывания.
// Внутренние параметры и служебные пути намеренно скрыты.

import {
  Activity,
  CandlestickChart,
  Check,
  CircleDollarSign,
  Radar,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { getPatternTgLabel } from "@/lib/pattern-labels";

interface PatternDef {
  key: string;
  name: string;
  englishName: string;
  icon: LucideIcon;
  accent: string;
  tint: string;
  label?: string;
  summary: string;
  durationRange: string;
  durationSample: number;
  basis: string[];
  confirmation: string;
  outcome: string;
  managementRules: string[];
  note?: string;
}

interface GroupDef {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  accent: string;
  patterns: PatternDef[];
}

const GROUPS: GroupDef[] = [
  {
    title: "Рыночная структура",
    subtitle: "Паттерны, которые читают форму движения цены",
    icon: CandlestickChart,
    accent: "border-blue-400/40",
    patterns: [
      {
        key: "stealth_breakout",
        name: getPatternTgLabel("stealth_breakout"),
        englishName: "Stealth Breakout — ABNeon Level Breakout",
        icon: CandlestickChart,
        accent: "text-blue-300",
        tint: "from-blue-500/15 via-blue-500/5 to-transparent",
        summary:
          "Цена закрылась выше сильного уровня сопротивления на всплеске объёма. Ловим начало движения после пробоя.",
        durationRange: "до 4 д",
        durationSample: 0,
        basis: [
          "уровень — зона ABNeon по дневным свечам (1D), от которой цена уже разворачивалась",
          "4H-свеча закрылась выше верха зоны, предыдущая закрылась не выше него",
          "зона была сопротивлением: дневная свеча до пробоя закрылась ниже зоны (возврат над поддержкой после прокола — не пробой)",
          "объём на свече пробоя фиолетовый или белый по VSA (спот + фьючерсы всех бирж, в долларах; объём ниже среднего за 120 свечей не считается)",
          "пробой — часть уже начавшегося движения: закрытие свечи пробоя минимум на 12% выше минимума за последние 24 часа",
          "волатильность разгоняется: средний размах 4H-свечи за 14 свечей (ATR) не ниже среднего за 50 свечей",
          "в монету заходят новые деньги: открытый интерес за последний час вырос минимум на 4%",
        ],
        confirmation:
          "Сигнал приходит после закрытия 4H-свечи пробоя — сразу или в течение 15 минут, пока досчитывается объём свечи. Пробой без яркого объёма сигналом не считается.",
        outcome:
          "Вход в начало нового движения сразу после пробоя уровня.",
        managementRules: [
          "Вход: вся позиция сразу",
          "Стоп: −8% от цены закрытия свечи пробоя",
          "Цена прошла +10%: стоп в безубыток",
          "С +20%: стоп идёт за ценой на 10 п.п. ниже пика и только поднимается",
          "Через 4 дня сделка закрывается по рынку",
        ],
      },
      {
        key: "neon_support_bounce",
        name: getPatternTgLabel("neon_support_bounce"),
        englishName: "Neon Support — Support Bounce",
        icon: ShieldCheck,
        accent: "text-pink-300",
        tint: "from-pink-500/15 via-pink-500/5 to-transparent",
        label: "🧪 Тестовый режим",
        summary:
          "Паттерн в тестовом режиме. Цена протестировала сильную зону поддержки и оттолкнулась вверх на объёме. Ловим отскок от поддержки по правилам трейдинга.",
        durationRange: "до 4 д",
        durationSample: 0,
        basis: [
          "зона поддержки ABNeon по дневным свечам (1D) — уровень, от которого цена уже разворачивалась; касание и вход смотрятся на 4H / 1H",
          "касание зоны засчитывается только сверху: предыдущая закрытая 4H-свеча закрылась строго выше верха зоны, а 4H-свеча касания открылась не ниже низа зоны; иначе это пробой снизу, не отскок",
          "вход по правилам отскока: первая закрытая зелёная часовая свеча с закрытием не ниже низа зоны, не раньше закрытия 4H-свечи покупателя и не позже 8 часов после минимума теста (новый минимум — новый тест); если она уже не последняя закрытая часовая свеча, бот ждёт следующую подходящую",
          "покупатель на касании: 4H-свеча касания или одна из двух следующих — с объёмом не ниже среднего за 120 свечей по Lucy's VSA (фьючерсы + спот всех бирж, в долларах); пока эти три свечи не закрылись, бот ждёт покупателя; не пришёл — сетап отменён",
          "новые деньги на входе: открытый интерес всех бирж за 15 минут в момент сигнала вырос больше чем на +0,18%; нет роста или нет данных — сигнала нет",
          "сетап отменяется, если 4H-свеча закрылась под зоной или за 48 часов после арма входа не было",
        ],
        confirmation:
          "Сигнал приходит после закрытия подходящей часовой свечи не раньше подтверждения покупателя. Если первая подходящая свеча уже не последняя закрытая, бот ждёт следующую; если 4H закрылась под зоной, сетап отменяется.",
        outcome: "Вход в начало движения от поддержки.",
        managementRules: [
          "Вход: вся позиция сразу",
          "Стоп: −8% от входа — с запасом на прокол уровня (захват ликвидности)",
          "На +5% — уведомление: по желанию можно зафиксировать часть, безубыток с +10%",
          "На +8% частичная фиксация 20–25%",
          "На +10% стоп в безубыток",
          "С +20% трейлинг: стоп идёт за ценой на 20 п.п. ниже пика",
          "Отмена: 4H-свеча закрылась под уровнем — сделка закрывается по рынку",
          "Через 4 дня сделка закрывается по рынку",
        ],
      },
    ],
  },
  {
    title: "Событийная динамика",
    subtitle: "Паттерны для резкой смены состояния рынка",
    icon: Zap,
    accent: "border-orange-400/40",
    patterns: [
      {
        key: "liquidation_cascade",
        name: "Каскад ликвидаций",
        englishName: "Liquidation Cascade",
        icon: CircleDollarSign,
        accent: "text-orange-300",
        tint: "from-orange-500/15 via-orange-500/5 to-transparent",
        label: "Рыночный стресс",
        summary:
          "После волны принудительных закрытий позиций давление продавцов выдыхается, и рынок начинает восстанавливаться. Ловим разворот после каскада.",
        durationRange: "от 6 ч до 4 д",
        durationSample: 123,
        basis: [
          "резкая волна ликвидаций",
          "в часе обнаружения каскада или за 2 часа до него — красная часовая свеча с кульминационным (белым) объёмом по Lucy's VSA",
          "признаки того, что продавцы выдохлись",
          "цена и спрос стабилизируются после стресса",
          "вход после закрытия часа, в котором обнаружен каскад",
          "на свече отскока ликвидации уже стихли",
        ],
        confirmation:
          "Сигнал подтверждает не сам каскад, а то, как рынок ведёт себя после его затухания.",
        outcome:
          "Вход в восстановление после вынужденных продаж. Именно здесь бывают самые большие движения.",
        managementRules: [
          "Вход: вся позиция сразу",
          "Стоп: −10% от входа",
          "Цена прошла +8%: стоп в безубыток",
          "На +10% придёт уведомление: можно вручную зафиксировать 20–25% позиции",
          "С +15%: стоп идёт за ценой на 10 п.п. ниже пика и только поднимается — большое движение не обрезается",
          "Через 4 дня сделка закрывается по рынку",
          "Отмен нет: сделка закрывается только стопом, безубытком, трейлингом или по времени",
          "BTC: вход только когда доля лонгов на рынке не выше 70%. Стоп −1%, с +1% стоп в безубыток, с +2% стоп идёт за ценой на 1 п.п. ниже пика",
        ],
      },
      {
        key: "impulse_buy",
        name: "Импульсная покупка",
        englishName: "Impulse Buy",
        icon: Zap,
        accent: "text-cyan-300",
        tint: "from-cyan-500/15 via-cyan-500/5 to-transparent",
        label: "Активный",
        summary:
          "Три часовые свечи подряд растут на ярком объёме, и последняя — на самом сильном. Ловим движение, в которое уже пошли крупные деньги.",
        durationRange: "до 5 д",
        durationSample: 0,
        basis: [
          "три закрытые часовые свечи подряд — зелёные",
          "объём всех трёх яркий по Lucy's VSA (спот + фьючерсы всех бирж, в долларах): оранжевый, фиолетовый или белый; объём ниже среднего за 120 свечей не считается",
          "объём последней свечи белый — самый сильный",
          "последняя свеча выросла минимум на 2%",
        ],
        confirmation:
          "Сигнал приходит через несколько минут после закрытия третьей часовой свечи, когда досчитан её объём. По одной монете — не чаще одного сигнала за 72 часа.",
        outcome:
          "Вход в продолжение сильного краткосрочного движения. Позиция делится на основную часть и «хвост», который ловит большие выносы.",
        managementRules: [
          "Вход: вся позиция сразу",
          "Стоп: −10% от входа",
          "Цена прошла +5%: стоп в безубыток",
          "На +10% фиксируется половина позиции",
          "Вторая половина остаётся открытой: её стоп в безубытке, а с +30% она идёт за ценой на 30 п.п. ниже пика",
          "Через 5 дней «хвост» закрывается по рынку",
          "Отмена через 6 ч и позже: сделка в минусе на 2% и больше, покупатель на споте ушёл (CVD за 30 мин и 1 ч в минусе), открытый интерес за 4 ч вырос меньше чем на 1% — придёт сообщение об отмене, закрой позицию по рынку",
          "Отмена через 72 ч: стоп ещё не в безубытке, открытый интерес за 30 мин падает и CVD на споте за 30 мин и 1 ч в минусе — закрой по рынку",
          "Отмена с убытком 5% и больше засчитывается как стоп-лосс",
        ],
      },
    ],
  },
];

function PatternCard({ pattern }: { pattern: PatternDef }) {
  const Icon = pattern.icon;

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border/70 bg-card/70 p-5 shadow-sm transition-all duration-200",
        "hover:-translate-y-0.5 hover:border-border hover:bg-card hover:shadow-lg hover:shadow-black/10",
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b opacity-80",
          pattern.tint,
        )}
      />

      <div className="relative space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3">
            <div
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-background/60",
                pattern.accent,
              )}
            >
              <Icon className="h-5 w-5" strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <h3 className="text-base font-semibold tracking-tight">
                  {pattern.name}
                </h3>
                {pattern.label ? (
                  <Badge
                    variant="outline"
                    className="rounded-full border-border/70 bg-background/40 px-2 py-0 text-[10px] font-medium text-muted-foreground"
                  >
                    {pattern.label}
                  </Badge>
                ) : null}
              </div>
              <p className="text-xs font-medium text-muted-foreground/70">
                {pattern.englishName}
              </p>
            </div>
          </div>
          <Target
            className={cn("h-4 w-4 shrink-0 opacity-50", pattern.accent)}
            strokeWidth={1.8}
          />
        </div>

        <p className="max-w-2xl text-sm leading-6 text-foreground/85">
          {pattern.summary}
        </p>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-violet-400/20 bg-violet-400/[0.05] px-3.5 py-2.5">
          <Activity className="h-4 w-4 shrink-0 text-violet-300" />
          <span className="text-xs font-semibold text-violet-200">
            Примерное время отработки: {pattern.durationRange}
          </span>
          {pattern.durationSample > 0 && (
            <span
              className="text-[10px] text-muted-foreground"
              title="Типичный диапазон между 20-м и 80-м процентилями фактического времени закрытых production-позиций. Отменённые сигналы не учитываются."
            >
              · на основе {pattern.durationSample} закрытых позиций
            </span>
          )}
        </div>

        <div className="border-t border-border/60 pt-4">
          <div className="space-y-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.04] p-3.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300/90">
              <ShieldCheck className="h-3.5 w-3.5" />
              Стоп, БУ и трейлинг
            </div>
            <ul className="space-y-2">
              {pattern.managementRules.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                    strokeWidth={2}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <Activity className="h-3.5 w-3.5" />
              Основа идеи
            </div>
            <ul className="space-y-2">
              {pattern.basis.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"
                >
                  <Check
                    className={cn(
                      "mt-0.5 h-3.5 w-3.5 shrink-0",
                      pattern.accent,
                    )}
                    strokeWidth={2}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 rounded-xl border border-border/50 bg-background/35 p-3.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5" />
              Что подтверждает сигнал
            </div>
            <p className="text-xs leading-5 text-muted-foreground">
              {pattern.confirmation}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-primary/15 bg-primary/[0.04] px-3.5 py-3">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary/80" />
          <div>
            <div className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary/80">
              Роль в системе
            </div>
            <p className="text-xs leading-5 text-muted-foreground">
              {pattern.outcome}
            </p>
          </div>
        </div>

        {pattern.note && (
          <p className="text-xs leading-5 text-muted-foreground/65">
            {pattern.note}
          </p>
        )}
      </div>
    </article>
  );
}

export default function PatternReference() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 pb-12">
      <header className="relative overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-br from-primary/[0.12] via-card/80 to-card/50 p-6 shadow-sm sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-40 w-64 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="relative">
          <div className="max-w-2xl space-y-4">
            <Badge
              variant="outline"
              className="rounded-full border-primary/25 bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary"
            >
              <Radar className="mr-1.5 h-3.5 w-3.5" />
              Обзор паттернов
            </Badge>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Справочник паттернов
              </h1>
              <p className="text-sm leading-6 text-muted-foreground sm:text-base">
                Правила сопровождения каждой позиции: стартовый стоп, перенос в
                БУ, цели, трейлинг и защищённый выход.
              </p>
              <p className="max-w-2xl text-xs leading-5 text-muted-foreground/80">
                Вход по каждому сигналу — вся позиция сразу по рынку.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold">Как читать справочник</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Здесь собраны только правила управления уже открытой позицией.
          </p>
        </div>
        <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          Активные рыночные сценарии
        </div>
      </div>

      {GROUPS.map((group) => {
        const GroupIcon = group.icon;

        return (
          <section key={group.title} className="space-y-4">
            <div className={cn("border-l-2 pl-4", group.accent)}>
              <div className="flex items-center gap-2">
                <GroupIcon className="h-4 w-4 text-muted-foreground" />
                <h2 className="text-lg font-semibold tracking-tight">
                  {group.title}
                </h2>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {group.subtitle}
              </p>
            </div>
            <div className="grid gap-4">
              {group.patterns.map((pattern) => (
                <PatternCard key={pattern.key} pattern={pattern} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
