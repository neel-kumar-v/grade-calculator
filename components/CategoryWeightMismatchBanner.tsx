"use client";

import { Checkbox } from "./ui/checkbox";
import { Scale } from "lucide-react";
import { finalCourseGrade } from "../lib/gradeCalculations";
import type { CategoryForGrade } from "../lib/gradeCalculations";

type Props = {
  categories: CategoryForGrade[];
  totalWeight: number;
  normalizeChecked: boolean;
  onNormalizeChange: (checked: boolean) => void;
  percentLabel: (fraction: number) => string;
};

export function CategoryWeightMismatchBanner({
  categories,
  totalWeight,
  normalizeChecked,
  onNormalizeChange,
  percentLabel,
}: Props) {
  const extraWeight = totalWeight - 100;
  const gradeProportional = finalCourseGrade(categories, true) * 100;
  const gradeListedWeights = finalCourseGrade(categories, false) * 100;
  const activeGrade = normalizeChecked ? gradeProportional : gradeListedWeights;

  const extraCreditPhrase =
    extraWeight > 0
      ? `the extra ${extraWeight.toFixed(2).replace(/\.00$/, "")}%`
      : `the missing ${Math.abs(extraWeight).toFixed(2).replace(/\.00$/, "")}%`;

  return (
    <div className="rounded-lg border border-amber-700/35 bg-amber-950/25 p-4 flex flex-col gap-3 dark:border-amber-600/30 dark:bg-amber-950/40">
      <p className="text-sm font-medium text-amber-100 dark:text-amber-50/90 flex flex-row gap-2 items-start">
        <Scale className="size-4 shrink-0 mt-0.5 text-amber-400/90" aria-hidden />
        <span>
          Category weights total {totalWeight.toFixed(2)}%, not 100%. Only your{" "}
          <strong className="font-semibold">overall</strong> grade changes with the
          option below — each category&apos;s score stays the same.
        </span>
      </p>
      <label className="flex items-start gap-2 text-sm cursor-pointer">
        <Checkbox
          className="mt-0.5"
          checked={normalizeChecked}
          onCheckedChange={(checked) => onNormalizeChange(checked === true)}
        />
        <span className="flex flex-col gap-1">
          <span className="text-foreground font-medium">
            Scale weights proportionally
          </span>
          <span className="text-muted-foreground leading-snug">
            {normalizeChecked ? (
              <>
                On: divide earned points by {totalWeight.toFixed(2)}% so weights
                act like shares of 100%. Overall now{" "}
                <span className="text-amber-100/95 dark:text-amber-50 font-medium tabular-nums">
                  {percentLabel(gradeProportional / 100)}
                </span>
                .
              </>
            ) : (
              <>
                Off: divide by 100% while still using each category&apos;s listed
                weight — {extraCreditPhrase} shifts your overall{" "}
                {extraWeight > 0 ? "up" : "down"}. Overall now{" "}
                <span className="text-amber-100/95 dark:text-amber-50 font-medium tabular-nums">
                  {percentLabel(gradeListedWeights / 100)}
                </span>
                .
              </>
            )}
          </span>
        </span>
      </label>
      <p className="text-xs text-muted-foreground tabular-nums pl-6">
        Compare: {percentLabel(gradeProportional / 100)} proportional
        {" · "}
        {percentLabel(gradeListedWeights / 100)} listed weights
        {" · "}
        using <span className="text-foreground/90">{percentLabel(activeGrade / 100)}</span>
      </p>
    </div>
  );
}