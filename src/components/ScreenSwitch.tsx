'use client'
import { useState } from "react";
import DailyCard from "./DailyCard";
import PuzzleScreen from "./PuzzleScreen";
import { Puzzle } from "../puzzle";
import { getDailyPuzzle } from "../lib/daily";

type View = "card" | "puzzle" | "result";

export default function PuzzleApp() {
  const [view, setView] = useState<View>("card");
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  
  if (view === "puzzle" && puzzle) {
    return <PuzzleScreen puzzle={puzzle} onBack={() => setView("card")} />
    
  }
  return (
  
  <DailyCard 
    onPlay={() => {
      setPuzzle(getDailyPuzzle(new Date()))
      setView("puzzle")
    
    }}
   />

    
  )
}
