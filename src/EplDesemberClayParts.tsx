import React from "react";
import { EplClayGifVideo } from "./components/EplClayGifVideo";
import {
  EPL_DESEMBER_PART1,
  EPL_DESEMBER_PART2,
  EPL_DESEMBER_PART3,
} from "./data/eplDesemberParts";

export const EplDesemberPart1Clay: React.FC = () => (
  <EplClayGifVideo config={EPL_DESEMBER_PART1} />
);

export const EplDesemberPart2Clay: React.FC = () => (
  <EplClayGifVideo config={EPL_DESEMBER_PART2} />
);

export const EplDesemberPart3Clay: React.FC = () => (
  <EplClayGifVideo config={EPL_DESEMBER_PART3} />
);
