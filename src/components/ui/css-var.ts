// 코드(JS)에서 써야 하는 시간 · 숫자 값을 CSS 토큰에서 읽는 도우미. 숫자를 코드에 직접 쓰지 않기 위해 둔다
// 브라우저에서만 읽을 수 있어서 서버에서 그릴 때나 토큰이 없을 때는 fallback을 쓴다

function read(name: string) {
  if (typeof window === "undefined") return "";
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** "1000ms" · "0.4s" 같은 시간 토큰을 밀리초 숫자로 */
export function cssTime(name: string, fallback: number) {
  const v = read(name);
  const n = parseFloat(v);
  if (Number.isNaN(n)) return fallback;
  return v.endsWith("ms") ? n : v.endsWith("s") ? n * 1000 : n;
}

/** "0.15" · "4px" 같은 숫자 토큰을 숫자로(px는 떼고 읽는다) */
export function cssNumber(name: string, fallback: number) {
  const n = parseFloat(read(name));
  return Number.isNaN(n) ? fallback : n;
}
