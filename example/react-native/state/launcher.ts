import type {ZohoSalesIQ} from '@react-native-zohosalesiq/mobilisten';

type VisibilityModes = typeof ZohoSalesIQ.Launcher.VisibilityMode;
/** A launcher visibility mode (a value of `ZohoSalesIQ.Launcher.VisibilityMode`). */
export type LauncherVisibilityMode = VisibilityModes[keyof VisibilityModes];

/** A launcher visibility that the Launcher screen applied. */
export interface LauncherChoice {
  mode: LauncherVisibilityMode;
  /** True when the mode was applied with `setVisibilityModeToCustomLauncher`. */
  isCustom: boolean;
}

/**
 * The launcher visibility that the Launcher screen last applied, or `null` when it applied none.
 * The Zylker store hides the launcher, and shows it again with this choice when the user leaves
 * the store (see `syncStoreLauncher` in store/StoreScreen.tsx).
 */
let launcherChoice: LauncherChoice | null = null;

export const getLauncherChoice = (): LauncherChoice | null => launcherChoice;

export const setLauncherChoice = (choice: LauncherChoice) => {
  launcherChoice = choice;
};
