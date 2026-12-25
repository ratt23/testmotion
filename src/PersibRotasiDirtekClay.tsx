import React from "react";
import { ContinuousClayGifVideo } from "./InggrisEropa7SceneClay";
import { PERSIB_ROTASI_DIRTEK_CLAY } from "./data/persibRotasiDirtekClay";

export const PersibRotasiDirtekClay: React.FC = () => (
  <ContinuousClayGifVideo config={PERSIB_ROTASI_DIRTEK_CLAY} />
);
