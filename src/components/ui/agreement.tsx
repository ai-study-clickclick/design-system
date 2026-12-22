"use client";

import { ChevronRight } from "lucide-react";
import { Checkbox, CheckboxGroup } from "./checkbox";
import { Divider } from "./divider";
import { IconButton } from "./icon-button";

// Agreement: 약관 동의 묶음(가입 · 계좌 개설). 9차 미팅에서 MVP에 넣음. 이름은 토스 TDS Agreement를 따른다
// 전체 동의(Checkbox square lg) → 구분선 → 항목(Checkbox ghost md). 항목은 "[필수]" · "[선택]"을 앞에 붙이고
// 전문을 볼 수 있으면 오른쪽 화살표(IconButton sm ghost)로 연다. 일부만 고르면 전체 동의는 indeterminate
// 필수를 다 골랐는지는 화면이 requiredChecked로 판단해 다음 버튼을 켠다
export type AgreementItem = { id: string; label: string; required?: boolean; onView?: () => void };

export type AgreementProps = {
  items: AgreementItem[];
  value: string[];
  onValueChange: (value: string[]) => void;
  allLabel?: string;
  className?: string;
};

export function Agreement({ items, value, onValueChange, allLabel = "전체 동의", className }: AgreementProps) {
  const all = items.length > 0 && items.every((i) => value.includes(i.id));
  const some = items.some((i) => value.includes(i.id));
  const toggle = (id: string, on: boolean) => onValueChange(on ? [...value, id] : value.filter((v) => v !== id));

  return (
    <div data-slot="agreement" className={className}>
      <Checkbox size="lg" label={allLabel} checked={all ? true : some ? "indeterminate" : false} onCheckedChange={() => onValueChange(all ? [] : items.map((i) => i.id))} />
      {/* 부모 줄(36)이 자식 줄(32)보다 높고 구분선이 있어 아래가 넓어 보인다. 구분선 위아래를 4로 줄여 시각 보정(Checkbox 갤러리와 같음) */}
      <Divider className="my-4" />
      <CheckboxGroup>
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-8">
            <Checkbox
              variant="ghost"
              label={`[${item.required ? "필수" : "선택"}] ${item.label}`}
              checked={value.includes(item.id)}
              onCheckedChange={(v) => toggle(item.id, v === true)}
              className="min-w-0 flex-1"
            />
            {/* 줄 높이 32가 붙어 있어 누르는 영역을 위아래로 넓히지 않는다 */}
            {item.onView && (
              <IconButton size="sm" className="before:inset-y-0" aria-label={`${item.label} 보기`} onClick={item.onView}>
                <ChevronRight aria-hidden className="text-neutral-subtle" />
              </IconButton>
            )}
          </div>
        ))}
      </CheckboxGroup>
    </div>
  );
}

/** 필수 항목을 모두 골랐는지 */
export function requiredChecked(items: AgreementItem[], value: string[]) {
  return items.filter((i) => i.required).every((i) => value.includes(i.id));
}
