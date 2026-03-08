/**
 * Signal context UI helpers — main-thread only.
 * Split from analysis-constants.ts to keep that module worker-safe
 * (analysis-constants.ts is bundled into the analysis Web Worker).
 */

import { t } from '@/services/i18n';
import { SIGNAL_CONTEXT, type SignalType, type SignalContext } from './analysis-constants';

export type { SignalType, SignalContext };

export function getSignalContext(type: SignalType): SignalContext {
  const key = SIGNAL_CONTEXT[type] ? type : 'fallback';
  return {
    whyItMatters: t(`signals.context.${key}.whyItMatters`),
    actionableInsight: t(`signals.context.${key}.actionableInsight`),
    confidenceNote: t(`signals.context.${key}.confidenceNote`),
  };
}
