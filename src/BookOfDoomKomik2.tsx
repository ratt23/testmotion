import React from "react";
import { BlackPantherNamorDoomedBase } from "./BlackPantherNamorDoomedKomik2";
import { BOOK_OF_DOOM_PARTS } from "./data/bookOfDoomParts";

export const BookOfDoomPart1: React.FC = () => (
  <BlackPantherNamorDoomedBase config={BOOK_OF_DOOM_PARTS.part1} />
);

export const BookOfDoomPart2: React.FC = () => (
  <BlackPantherNamorDoomedBase config={BOOK_OF_DOOM_PARTS.part2} />
);

export const BookOfDoomPart3: React.FC = () => (
  <BlackPantherNamorDoomedBase config={BOOK_OF_DOOM_PARTS.part3} />
);
