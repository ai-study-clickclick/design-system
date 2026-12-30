import Link from "next/link";
import DocPage from "../doc-page";
import { ChevronRight } from "lucide-react";
import { getScreenInfo, getScreens } from "./screens";

export const metadata = { title: "Prototypes · 딸깍 디자인 시스템" };

export default function PrototypesPage() {
  const screens = getScreens().map(getScreenInfo);

  return (
    <DocPage
      href="/prototypes"
      category="Prototypes"
      title="All screens"
      description="화면 하나가 폴더 하나다. 최근에 만든 화면이 위에 있다."
      toc={[]}
    >
      {screens.length === 0 ? (
        <p className="rounded-md bg-neutral-muted p-20 text-body-md text-neutral-muted">
          아직 만든 화면이 없다. 화면을 만들면 여기와 왼쪽 메뉴에 나온다.
        </p>
      ) : (
        <ul className="divide-y divide-neutral-weak border-y border-neutral-weak">
          {screens.map(({ name, title, version }) => (
            <li key={name}>
              <Link
                href={`/prototypes/${name}`}
                className="flex min-h-touch-min-tight items-center justify-between gap-12 py-12 text-body-md hover:bg-transparent-pressed md:px-12 md:py-0"
              >
                {/* 휴대폰: 화면 이름 + 폴더 이름 · 버전 두 줄. PC: 폴더 이름 한 줄 */}
                <span className="min-w-0 md:hidden">
                  <span className="block truncate text-label-base text-neutral">{title ?? name}</span>
                  <span className="mt-4 block truncate text-body-sm text-neutral-muted">
                    {[title && name, version].filter(Boolean).join(" · ")}
                  </span>
                </span>
                <span className="hidden md:inline">{name}</span>
                <ChevronRight size={20} aria-hidden className="shrink-0 text-neutral-subtle md:hidden" />
                <span aria-hidden className="hidden text-neutral-muted md:inline">→</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </DocPage>
  );
}
