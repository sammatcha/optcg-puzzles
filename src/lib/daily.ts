import { puzzles } from "./puzzles";



export const dayIndex = (date: Date) => {
    const startDate = new Date(2026, 10,11);
    const diff = date.getTime() - startDate.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    return days;
}

export const getDailyPuzzle = (date: Date) => {
    return puzzles[dayIndex(date) % puzzles.length];

}