export const studioCodes = ['TS-09','TS-11','TS-16','TS-20','TS-22','TS-28','TS-29','TS-41','TS-50','TS-67'];

export function cover(code: string) {
  return studioCodes.includes(code) ? `/studio/${code}-01.webp` : `/selection/webp/${code}.webp`;
}
