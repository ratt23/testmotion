import React from "react";
import { FootballClayGabunganVideo } from "./EplDesemberGabunganClay";
import { PERSIB_KALAH_GABUNGAN } from "./data/persibKalahGabungan";

export const PersibKalahAkademiClay: React.FC = () => (
  <FootballClayGabunganVideo config={PERSIB_KALAH_GABUNGAN} />
);
