import { z } from "zod";

const Power = z.number().int().nonnegative();
const CounterValue = z.union([z.literal(0), z.literal(1000), z.literal(2000)]);
const Hand = z.array(CounterValue);

const Fighter = z.object({
  basePower: Power,
  donAttached: Power.default(0),
});

const Leader = Fighter.extend({
  kind: z.literal("leader"),
  life: Power.optional(),
});

const Character = Fighter.extend({
  kind: z.literal("character"),
});

const Piece = z.discriminatedUnion("kind", [Leader, Character]);

const Battle = z.object({
  attackers: z.array(Piece).min(1).max(4),
  target: Piece,
  hand: Hand,
  attackerSide: z.enum(["theirs", "yours"]).default("theirs"),
  blocker: Character.optional(),
});

const Option = z.object({ id: z.string().min(1), label: z.string().min(1) });

const Base = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  difficulty: z.number().int().min(1).max(5),
  tags: z.array(z.string()),
  rulesVersion: z.string(),
  sources: z.array(z.string()),
  question: z.string(),
  options: z.array(Option).min(2),
  recommended: z.string(),
  reasoning: z.string(),
  verifiedBy: z.enum(["code", "manual"]),
});

function checkOptions(p: z.infer<typeof Base>, ctx: z.RefinementCtx) {
  const ids = p.options.map((o) => o.id);
  if (new Set(ids).size !== ids.length)
    ctx.addIssue({ code: "custom", message: "option ids must be unique", path: ["options"] });
  if (!ids.includes(p.recommended))
    ctx.addIssue({ code: "custom", message: "recommended must be an option id", path: ["recommended"] });
}

export const BattlePuzzle = Base.extend({
  type: z.literal("battle"),
  scenario: Battle,
}).superRefine(checkOptions);

export const Puzzle = z.discriminatedUnion("type", [BattlePuzzle]);
export type Puzzle = z.infer<typeof Puzzle>;