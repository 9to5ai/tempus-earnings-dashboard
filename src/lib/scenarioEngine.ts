// ============================================================
// Scenario Engine — Post-Earnings Analysis
// ============================================================
//
// Given actual vs. expected metrics, determines beat/miss/meet
// for each metric, updates the Earnings Setup Score, and produces
// a Bull / Base / Bear scenario interpretation.
// ============================================================

import type { ScenarioInputs, ScenarioOutput } from "@/types";
import { calculateEarningsSetupScore } from "@/lib/scoring";

export function runScenarioEngine(inputs: ScenarioInputs): ScenarioOutput {
  const {
    actualRevenue,
    consensusRevenue,
    guidance,
    actualEbitda,
    consensusEbitda,
    actualLoss,
    diagnosticsRevenue,
    dataAppsRevenue,
    grossMargin,
    updatedGuidance,
  } = inputs;

  // ---------- Beat / Miss / Meet ----------
  const revenueDelta = consensusRevenue > 0
    ? ((actualRevenue - consensusRevenue) / consensusRevenue) * 100
    : 0;
  const revenueBeatMissMeet =
    revenueDelta > 1.5 ? "Beat" : revenueDelta < -1.5 ? "Miss" : "Meet";

  const ebitdaDelta = consensusEbitda > 0
    ? ((actualEbitda - consensusEbitda) / consensusEbitda) * 100
    : 0;
  const ebitdaBeatMissMeet =
    ebitdaDelta > 3 ? "Beat" : ebitdaDelta < -3 ? "Miss" : "Meet";

  // ---------- Guidance Assessment ----------
  const guidanceMaintained = !updatedGuidance || updatedGuidance === 0 || updatedGuidance === guidance;
  const guidanceRaised = !!updatedGuidance && updatedGuidance > guidance;
  const guidanceCut = !!updatedGuidance && updatedGuidance > 0 && updatedGuidance < guidance;

  // ---------- Data & Apps Assessment ----------
  const dataAppsBeat =
    dataAppsRevenue > 70 ? "Beat" : dataAppsRevenue < 62 ? "Miss" : "Meet";
  const dataAppsStrong = dataAppsRevenue >= 75;

  // ---------- Key Highlights ----------
  const keyHighlights: string[] = [];
  if (revenueBeatMissMeet === "Beat") {
    keyHighlights.push(`Revenue beat: $${actualRevenue}M vs. $${consensusRevenue}M consensus (+${revenueDelta.toFixed(1)}%)`);
  }
  if (ebitdaBeatMissMeet === "Beat") {
    keyHighlights.push(`EBITDA beat: $${actualEbitda}M vs. $${consensusEbitda}M consensus (+${ebitdaDelta.toFixed(1)}%)`);
  }
  if (guidanceRaised) {
    keyHighlights.push(`FY2026 guidance RAISED to $${updatedGuidance}M (from $${guidance}M)`);
  }
  if (guidanceMaintained && revenueBeatMissMeet === "Beat") {
    keyHighlights.push("Revenue beat with guidance reaffirmed — credible management signal");
  }
  if (dataAppsStrong) {
    keyHighlights.push(`Data & Applications strong at $${dataAppsRevenue}M — the platform thesis is alive`);
  }
  if (actualEbitda > 30) {
    keyHighlights.push(`EBITDA margin expanding: $${actualEbitda}M in Q1 is above seasonal`);
  }

  // ---------- Key Concerns ----------
  const keyConcerns: string[] = [];
  if (revenueBeatMissMeet === "Miss") {
    keyConcerns.push(`Revenue miss: $${actualRevenue}M vs. $${consensusRevenue}M consensus`);
  }
  if (ebitdaBeatMissMeet === "Miss") {
    keyConcerns.push(`EBITDA miss: $${actualEbitda}M vs. $${consensusEbitda}M consensus`);
  }
  if (guidanceCut) {
    keyConcerns.push(`GUIDANCE CUT: FY2026 revenue guidance lowered to $${updatedGuidance}M from $${guidance}M`);
  }
  if (dataAppsBeat === "Miss") {
    keyConcerns.push(`Data & Applications weak at $${dataAppsRevenue}M — platform thesis at risk`);
  }
  if (grossMargin > 0 && grossMargin < 54) {
    keyConcerns.push(`Gross margin compressed to ${grossMargin}% — mix shift toward lower-margin Diagnostics`);
  }
  if (actualLoss < -45) {
    keyConcerns.push(`Net loss widened to $${actualLoss}M — cost growth outpacing revenue`);
  }
  if (guidanceMaintained && revenueBeatMissMeet === "Meet") {
    keyConcerns.push("In-line results without guidance raise — no positive surprise");
  }

  // ---------- Updated Score (simplified model) ----------
  let updatedScore = 62; // start from baseline

  if (revenueBeatMissMeet === "Beat") updatedScore += 5;
  if (revenueBeatMissMeet === "Miss") updatedScore -= 8;

  if (ebitdaBeatMissMeet === "Beat") updatedScore += 4;
  if (ebitdaBeatMissMeet === "Miss") updatedScore -= 6;

  if (guidanceRaised) updatedScore += 8;
  if (guidanceCut) updatedScore -= 12;
  if (guidanceMaintained && revenueBeatMissMeet === "Beat") updatedScore += 3;

  if (dataAppsBeat === "Beat") updatedScore += 5;
  if (dataAppsBeat === "Miss") updatedScore -= 5;

  if (grossMargin > 0 && grossMargin >= 58) updatedScore += 2;
  if (grossMargin > 0 && grossMargin < 54) updatedScore -= 3;

  if (actualLoss > -30) updatedScore += 2;
  if (actualLoss < -55) updatedScore -= 2;

  updatedScore = Math.max(0, Math.min(100, updatedScore));

  // ---------- Scenario Result ----------
  let result: "Bull" | "Base" | "Bear";

  const bullSignals =
    (revenueBeatMissMeet === "Beat" ? 1 : 0) +
    (ebitdaBeatMissMeet === "Beat" ? 1 : 0) +
    (guidanceRaised ? 2 : guidanceMaintained && revenueBeatMissMeet === "Beat" ? 1 : 0) +
    (dataAppsBeat === "Beat" ? 1 : 0);

  const bearSignals =
    (revenueBeatMissMeet === "Miss" ? 1 : 0) +
    (ebitdaBeatMissMeet === "Miss" ? 1 : 0) +
    (guidanceCut ? 2 : 0) +
    (dataAppsBeat === "Miss" ? 1 : 0);

  if (bullSignals >= 3 && bearSignals === 0) {
    result = "Bull";
  } else if (bearSignals >= 3 && bullSignals <= 1) {
    result = "Bear";
  } else {
    result = "Base";
  }

  // ---------- Interpretation ----------
  let interpretation = "";
  if (result === "Bull") {
    interpretation =
      `This was a bullish quarter for Tempus. Revenue ${revenueBeatMissMeet.toLowerCase()}, ` +
      `EBITDA ${ebitdaBeatMissMeet.toLowerCase()}${guidanceRaised ? ", guidance RAISED" : " and guidance maintained"}. ` +
      `Data & Applications at $${dataAppsRevenue}M ${dataAppsStrong ? "accelerated meaningfully" : "remained healthy"}. ` +
      `The setup score moves from 62 to ${updatedScore}. ` +
      `Investor Day on June 15 should be the next catalyst — management has earned the benefit of the doubt.`;
  } else if (result === "Bear") {
    interpretation =
      `This was a bearish quarter for Tempus. ` +
      `${revenueBeatMissMeet === "Miss" ? `Revenue missed by ${Math.abs(revenueDelta).toFixed(1)}%. ` : ""}` +
      `${ebitdaBeatMissMeet === "Miss" ? `EBITDA disappointed. ` : ""}` +
      `${guidanceCut ? `Management cut FY2026 guidance to $${updatedGuidance}M. ` : ""}` +
      `${dataAppsBeat === "Miss" ? `Data & Applications growth slowing is the most alarming signal. ` : ""}` +
      `The setup score drops from 62 to ${updatedScore}. ` +
      `This is not a stock to own going into Investor Day without evidence of stabilization.`;
  } else {
    interpretation =
      `A mixed / in-line quarter. Revenue ${revenueBeatMissMeet.toLowerCase()}, EBITDA ${ebitdaBeatMissMeet.toLowerCase()}, ` +
      `guidance ${guidanceRaised ? "raised" : guidanceCut ? "cut" : "maintained"}. ` +
      `No major surprises in either direction. The setup score remains at ${updatedScore}. ` +
      `The market will likely give management the benefit of the doubt heading into Investor Day, ` +
      `but June 15 becomes even more critical to prove the Data & Applications platform thesis.`;
  }

  return {
    result,
    revenueBeatMissMeet,
    ebitdaBeatMissMeet,
    updatedScore,
    interpretation,
    keyHighlights,
    keyConcerns,
  };
}
