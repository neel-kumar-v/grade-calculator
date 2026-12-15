"use client";

import { Checkbox } from "./ui/checkbox";
import { finalCourseGrade } from "../lib/gradeCalculations";
import type { CategoryForGrade } from "../lib/gradeCalculations";

type Props = {
  categories: CategoryForGrade[];
  totalWeight: number;
  normalizeChecked: boolean;
  onNormalizeChange: (checked: boolean) => void;
  percentLabel: (fraction: number) => string;
};

function formatWeight(n: number): string {
  return n.toFixed(2).replace(/\.00$/, "");
}

export function CategoryWeightMismatchBanner({
  categories,
  totalWeight,
  normalizeChecked,
  onNormalizeChange,
  percentLabel,
}: Props) {
  const scaled = percentLabel(finalCourseGrade(categories, true));
  const listed = percentLabel(finalCourseGrade(categories, false));

  return (
    <div className="rounded-lg border border-amber-700/35 bg-amber-950/25 p-3 flex flex-col gap-2 dark:border-amber-600/30 dark:bg-amber-950/40">
      <p className="text-sm text-amber-100/90 dark:text-amber-50/90">
        Weights total {formatWeight(totalWeight)}%, not 100%. Category scores stay put; overall
        grade follows this setting.
      </p>
      <label className="flex items-center gap-2 text-sm cursor-pointer">
        <Checkbox
          checked={normalizeChecked}
          onCheckedChange={(checked) => onNormalizeChange(checked === true)}
        />
        <span className="text-foreground">
          Scale proportionally
          <span className="text-muted-foreground tabular-nums">
            {" "}
            ({scaled} scaled, {listed} listed)
          </span>
        </span>
      </label>
    </div>
  );
}