import { puzzles } from "@/src/lib/puzzles";
import PuzzleScreen from "@/src/components/PuzzleScreen";


export default function Dev() {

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

