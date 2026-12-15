"use client";

import { Checkbox } from "./ui/checkbox";
import { TriangleAlert } from "lucide-react";
type Props = {
  totalWeight: number;
  normalizeChecked: boolean;
  onNormalizeChange: (checked: boolean) => void;
};

function formatWeight(n: number): string {
  return n.toFixed(2).replace(/\.00$/, "");
}

export function CategoryWeightMismatchBanner({
  totalWeight,
  normalizeChecked,
  onNormalizeChange,
}: Props) {
  return (
    <div className="rounded-lg border border-amber-700/35 bg-amber-950/25 px-3 py-2.5 dark:border-amber-600/30 dark:bg-amber-950/40">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
        <span className="flex items-center gap-2 text-amber-100/90 dark:text-amber-50/90 min-w-0">
          <TriangleAlert className="size-4 shrink-0 text-amber-400/90" aria-hidden />
          Weights total {formatWeight(totalWeight)}%, not 100%.
        </span>
        <label className="flex items-center gap-2 cursor-pointer shrink-0">
          <Checkbox
            checked={normalizeChecked}
            onCheckedChange={(checked) => onNormalizeChange(checked === true)}
          />
          <span className="text-foreground">Scale proportionally</span>
        </label>
      </div>
    </div>
  );
}