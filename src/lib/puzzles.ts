import {z} from "zod";
import {Puzzle} from "../puzzle";
import raw from "@/data/puzzles/puzzles.json";

export const puzzles = z.array(Puzzle).parse(raw);