import PuzzleBoard from "@/src/components/Board";
import PuzzleQuestion from "@/src/components/AnswerOptions";
import { puzzles } from "@/src/lib/puzzles";
import type { Puzzle } from "@/src/puzzle";
import PuzzleScreen from "@/src/components/PuzzleScreen";


export default function Dev() {
    const puzzle = puzzles
    return(
        <div>
            {puzzles.map((p) => (
                <div key={p.id}>
                    <p>{p.id}</p>
                    <p>{p.question}</p>
                    <PuzzleScreen puzzle={p}  />
                </div>
            ))}
        </div>
    )
}

