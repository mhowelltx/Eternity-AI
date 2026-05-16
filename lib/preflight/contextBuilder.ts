// Builds Eternity's GameKBContext from pre-flight results and wealth patterns.
// Targets ~200 tokens: preflight status summary + 3-4 contextually relevant strategies.

import type { GameKBContext, SaveStateContext } from '@/lib/eternity/persona';
import type { PreflightResult, ChecklistItemResult } from './verifier';
import { WEALTH_PATTERNS, type WealthPattern } from '@/constants/wealthPatterns';
import { PREFLIGHT_CHECKLIST } from '@/constants/preflightChecklist';

function selectRelevantPatterns(
  result: PreflightResult | null,
  saveState: SaveStateContext | null,
  patterns: WealthPattern[]
): WealthPattern[] {
  if (result === null) {
    // No preflight data — return three lowest-setup fallbacks
    return patterns
      .filter((p) => p.setupLevel === 'Low')
      .slice(0, 3);
  }

  const verifiedItemIds = new Set(
    result.items
      .filter((r) => r.status === 'verified')
      .map((r) => r.itemId)
  );

  const scored = patterns.map((p) => {
    let score = 0;

    // Pattern is ready if all required items are verified
    const allReady =
      p.requiredItems.length === 0 ||
      p.requiredItems.every((id) => verifiedItemIds.has(id));
    if (allReady) score += 10;

    // Bonus for freighter-based patterns when fleet_command is verified
    if (p.requiresFreighter && verifiedItemIds.has('fleet_command')) score += 3;

    // Prefer lower setup levels for earlier recommendations
    if (p.setupLevel === 'Low') score += 2;
    if (p.setupLevel === 'Medium') score += 1;

    // Save state hints
    if (saveState?.shipCount !== undefined && saveState.shipCount > 2) {
      if (p.requiresFreighter) score += 2;
    }

    return { pattern: p, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((s) => s.pattern);
}

function formatPreflightStatus(result: PreflightResult): string {
  const lines: string[] = [];

  lines.push(
    `Session readiness: ${result.readinessScore}/${result.totalCount} items confirmed` +
      (result.hasSaveData
        ? ` (${result.autoVerifiedCount} auto-verified from save, ${result.manualCheckedCount} manually checked).`
        : ' (no save file — manual checks only).')
  );

  const pending = result.items
    .filter((r: ChecklistItemResult) => r.status === 'failed' || r.status === 'manual_pending')
    .map((r: ChecklistItemResult) => {
      const item = PREFLIGHT_CHECKLIST.find((c) => c.id === r.itemId);
      return item?.label ?? r.itemId;
    });

  if (pending.length > 0) {
    lines.push(`Needs attention: ${pending.join(', ')}.`);
  }

  return lines.join('\n');
}

function formatPattern(p: WealthPattern): string {
  const currency = p.secondaryCurrency
    ? `${p.currency}+${p.secondaryCurrency}`
    : p.currency;
  return `- ${p.title}: ${p.oneLiner} (${p.activity}, ${currency})`;
}

export function buildPreflightGameKB(
  preflightResult: PreflightResult | null,
  saveState: SaveStateContext | null
): GameKBContext {
  const relevant = selectRelevantPatterns(preflightResult, saveState, WEALTH_PATTERNS);

  const parts: string[] = [];

  if (preflightResult !== null) {
    parts.push(`PRE-FLIGHT STATUS:\n${formatPreflightStatus(preflightResult)}`);
  }

  if (relevant.length > 0) {
    const patternLines = relevant.map(formatPattern).join('\n');
    parts.push(`WEALTH STRATEGIES (contextually relevant):\n${patternLines}`);
  }

  return { summary: parts.join('\n\n') };
}
