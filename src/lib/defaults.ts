import type { StatementOptions } from './generator'

// Default generator settings. Also used by the /s/<code> function to find
// and replace the pre-rendered sample statement.
export const DEFAULT_OPTIONS: StatementOptions = {
  topic: 'artificial intelligence',
  severity: 3,
  includeStakeholder: true,
  includeTimeline: false,
  includeJointStatement: false,
}
