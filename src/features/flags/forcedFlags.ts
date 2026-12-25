import {
  FLAG_FORCE_STORAGE_KEY,
  resetBrowserFlagContext,
} from '@intlayer/core/flags';
import { useSyncExternalStore } from 'react';
import type { FlagRegistryValues } from 'react-intlayer/flags';

/**
 * Up to 10.0.0-canary.3, Metro loads the CommonJS build of `react-intlayer`, and
 * its own copy of `@intlayer/core` with it: that one is reset too.
 */
const commonJsFlags: typeof import('@intlayer/core/flags') = require('@intlayer/core/flags');

const forcedFlagsListeners = new Set<() => void>();

/**
 * Intlayer reads the forced values of the visit from `?intlayer_force=…`, or
 * from this storage. An app has no URL: write there, then have them read again.
 */
const setForcedFlags = (flagValues: Partial<FlagRegistryValues>) => {
  sessionStorage.setItem(FLAG_FORCE_STORAGE_KEY, JSON.stringify(flagValues));
  resetBrowserFlagContext();
  commonJsFlags.resetBrowserFlagContext();
  for (const notifyListener of forcedFlagsListeners) notifyListener();
};

export const forceFlags = setForcedFlags;

/** Drops the forced values: `useFlag` decides again. */
export const resetForcedFlags = () => setForcedFlags({});

const subscribeToForcedFlags = (onChange: () => void) => {
  forcedFlagsListeners.add(onChange);

  return () => forcedFlagsListeners.delete(onChange);
};

/** Renders the component again when values are forced. */
export const useForcedFlags = (): string | null =>
  useSyncExternalStore(subscribeToForcedFlags, () =>
    sessionStorage.getItem(FLAG_FORCE_STORAGE_KEY)
  );
