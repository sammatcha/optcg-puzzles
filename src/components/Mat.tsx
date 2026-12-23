import Card from "./Card";

type Side = "yours" | "theirs";

type CardData = { power: number; don?: number, donActive?:boolean, total?: number, rested?: boolean };

type MatProps = {
  side: Side;
  characters: CardData[];
  leader?: CardData;
  life?: number;
};

const tint: Record<Side, string> = {
  yours: "bg-zinc-50 dark:bg-zinc-900",
  theirs: "bg-zinc-50 dark:bg-zinc-900",
};

const areas: Record<Side, string> = {
  yours: `"life char char char char " "life . leader stage deck" "don cost cost cost trash"`,
  theirs: `"trash cost cost cost don" "deck stage leader . life" "char char char char life"`,
};

const columns: Record<Side, string> = {
  yours: "12cqw 1fr 19cqw 19cqw 19cqw",
  theirs: "19cqw 19cqw 19cqw 1fr 12cqw",
};

const rows: Record<Side, string> = {
  yours: "19cqw 19cqw 10cqw",
  theirs: "10cqw 19cqw 19cqw",
};

function Zone({ area, label, children }: { area: string; label: string; children?: React.ReactNode }) {
  return (
    <div
      style={{ gridArea: area }}
      className={`flex min-w-0 items-center justify-center gap-[1.5cqw] rounded-[1cqw] ${
        children
          ? ""
          : "border border-dashed border-zinc-200 text-center text-[max(8px,2cqw)] leading-tight text-zinc-400 dark:border-zinc-700 dark:text-zinc-500"
      }`}
    >
      {children ?? label}
    </div>
  );
}

export default function Mat({ side, characters, leader, life }: MatProps) {
  return (
    <div
      className={`grid gap-[1cqw] p-[2cqw] ${tint[side]}`}
      style={{
        gridTemplateColumns: columns[side],
        gridTemplateRows: rows[side],
        gridTemplateAreas: areas[side],
      }}
    >
      <Zone area="char" label="Character area">
        {characters.length
          ? characters.map((c, i) => (
              <Card key={i} value={c.power} don={c.don} donActive={c.donActive} total={c.total} rested={c.rested} side={side} />
            ))
          : null}
      </Zone>

      <Zone area="leader" label="Leader">
        {leader ? (
          <Card
            value={leader.power}
            don={leader.don}
            total={leader.total}
            rested={leader.rested}
            side={side}
            leader
          />
        ) : null}
      </Zone>

      <Zone area="life" label="Life">
        {life !== undefined ?
            <div className="flex flex-col gap-[0.8cqw]">
                {Array.from({length: life}).map((_, i) => (
                    <div
                        key={i}
                        className="h-[3cqw] w-[8cqw] rounded-[0.5cqw] border border-amber-600 dark:border-amber-400"
                    />
                ))}
            </div>
            :(null)
        }
      </Zone>

      <Zone area="stage" label="Stage" />
      <Zone area="deck" label="Deck" />
      <Zone area="don" label="DON!!" />
      <Zone area="cost" label="Cost area" />
      <Zone area="trash" label="Trash" />
    </div>
  );
}
