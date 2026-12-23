import Mat from "./Mat";
import type { Puzzle } from "@/src/puzzle";
import Card from "./Card";

type PuzzleBoardProps = {
  puzzle: Puzzle;
  onBack?: () => void;
};

type Side = "yours" | "theirs";

export default function Board({ puzzle }: PuzzleBoardProps) {
  const { attackers, target, hand, attackerSide, blocker } = puzzle.scenario;

  const targetSide: Side = attackerSide === "theirs" ? "yours" : "theirs";
  const handSide: Side = targetSide; // the hand belongs to the target's side

  const slots = [
  ...attackers.map((a) => ({ piece: a, side: attackerSide as Side, rested: true, isAttacker: true })),
  { piece: target, side: targetSide, rested: target.kind === "character", isAttacker: false },
  ...(blocker ? [{ piece: blocker, side: targetSide, rested: false, isAttacker: false }] : []),
];


  const cardsFor = (side: Side, kind: "leader" | "character") =>
    slots
      .filter((s) => s.side === side && s.piece.kind === kind)
      .map((s) => ({ 
        power: s.piece.basePower,
        don: s.piece.donAttached, 
        donActive: s === slots[0],
        total:
            s === slots[0] && s.piece.donAttached > 0
            ? s.piece.basePower + 1000 * s.piece.donAttached
            : undefined,
        rested: s.rested 
    }));

  const matProps = (side: Side) => {
    const p = slots.find((s) => s.side === side && s.piece.kind === "leader")?.piece;
    return {
      side,
      characters: cardsFor(side, "character"),
      leader: cardsFor(side, "leader")[0],
      life: p && p.kind === "leader" ? p.life : undefined,

    };
  };

  return (
    <div className="@container mx-auto w-[min(100%,max(260px,calc((100dvh-340px)*0.8)))] @3xl:w-[min(560px,55cqw,calc((100dvh-150px)*0.8))]">
      <div className="overflow-hidden rounded-[3cqw] border border-zinc-200 dark:border-zinc-700">
        <Mat {...matProps("theirs")} />
        <div className="h-px bg-zinc-300 dark:bg-zinc-600" />
        <Mat {...matProps("yours")} />
      </div>

      <div className="mt-[2.5cqw] flex flex-col items-center gap-[1.2cqw]">
        <p className="text-[max(11px,2.6cqw)] text-slate-600 dark:text-slate-400">
          {handSide === "yours" ? "Your hand" : "Their hand (revealed)"}
        </p>
        <div className="flex flex-wrap justify-center gap-[1.5cqw] ">
          {hand.map((c, i) => (
            <Card key={i} counter={c} side={handSide} small  />
          ))}
        </div>
      </div>
    </div>
  );
}