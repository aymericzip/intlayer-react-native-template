import {
  FLAG_FORCE_QUERY_PARAMETER,
  FLAG_FORCE_STORAGE_KEY,
} from '@intlayer/core/flags';
import type { FlagRegistryValues } from 'react-intlayer/flags';

/** Reloads the page with `?intlayer_force=…`, a link that can be shared. */
export const forceFlags = (flagValues: Partial<FlagRegistryValues>) => {
  const url = new URL(window.location.href);
  const forcedPairs = Object.entries(flagValues).map(
    ([flagKey, flagValue]) => `${flagKey}:${String(flagValue)}`
  );

  url.searchParams.set(FLAG_FORCE_QUERY_PARAMETER, forcedPairs.join(','));
  window.location.assign(url);
};

/** Drops the forced values and reloads the page without them. */
export const resetForcedFlags = () => {
  sessionStorage.removeItem(FLAG_FORCE_STORAGE_KEY);

  const url = new URL(window.location.href);
  url.searchParams.delete(FLAG_FORCE_QUERY_PARAMETER);
  window.location.assign(url);
};

/** The page reloads on the web: nothing to follow. */
export const useForcedFlags = (): null => null;
