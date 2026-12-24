import Link from "next/link";
import DocPage from "../doc-page";
import { screenGroups } from "../site-nav";
import { getScreens } from "./screens";

export const metadata = { title: "Prototypes · 딸깍 디자인 시스템" };

export default function PrototypesPage() {
  const screens = getScreens();

  return (
    <DocPage
      href="/prototypes"
      category="Prototypes"
      title="All screens"
      description="화면 하나가 폴더 하나다. 비교하는 시안이 위에 있고, 나머지는 최근에 만든 화면부터 보인다."
      toc={[]}
    >
      {screens.length === 0 ? (
        <p className="rounded-md bg-neutral-muted p-20 text-body-md text-neutral-muted">
          아직 만든 화면이 없다. 화면을 만들면 여기와 왼쪽 메뉴에 나온다.
        </p>
      ) : (
        <div className="flex flex-col gap-40">
          {screenGroups(screens).map((group) => (
            <section key={group.title} aria-label={group.title}>
              <h2 className="mb-12 text-title-sm">{group.title}</h2>
              <ul className="divide-y divide-neutral-weak border-y border-neutral-weak">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex min-h-touch-min-tight items-center justify-between px-12 text-body-md hover:bg-transparent-pressed"
                    >
                      {item.title}
                      <span aria-hidden className="text-neutral-muted">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </DocPage>
  );
}
