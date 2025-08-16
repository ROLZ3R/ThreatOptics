export function combineResults(...args) {
  const merged = {};
  for (const source of args) {
    if (Array.isArray(source)) {
      merged.list_results = [...(merged.list_results || []), ...source];
    } else if (typeof source === "object" && source !== null) {
      Object.assign(merged, source);
    }
  }
  return merged;
}
