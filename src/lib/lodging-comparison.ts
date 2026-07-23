export interface LodgingOption {
  room: number;
  meals: number;
  drinks: number;
  activities: number;
  transport: number;
  fees: number;
}

export function lodgingTotal(option: LodgingOption): number {
  return Object.values(option).reduce((sum, value) => sum + value, 0);
}

export function compareLodgingOptions(options: Record<string, LodgingOption>) {
  return Object.entries(options)
    .map(([id, option]) => ({ id, total: lodgingTotal(option), ...option }))
    .sort((a, b) => a.total - b.total);
}
