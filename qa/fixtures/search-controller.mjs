export function createSearchController() {
  let requestId = 0;
  let latest = null;
  return {
    async search(query, fetcher) {
      const currentId = ++requestId;
      const result = await fetcher(query);
      if (currentId === requestId) latest = result;
      return result;
    },
    get value() { return latest; },
  };
}
