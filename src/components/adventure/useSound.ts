"use client";

import { useSyncExternalStore } from "react";
import {
  getServerSoundEnabled,
  getSoundEnabled,
  setSoundEnabled,
  subscribeSound
} from "@/lib/sound";

export function useSoundEnabled() {
  const enabled = useSyncExternalStore(subscribeSound, getSoundEnabled, getServerSoundEnabled);
  return [enabled, setSoundEnabled] as const;
}
