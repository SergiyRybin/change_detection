/** Число українською: десяткова кома. */
export const fmt = (x: number, d = 1) => x.toFixed(d).replace('.', ',');
export const signed = (x: number, d = 1) => (x > 0 ? '+' : '') + fmt(x, d);
