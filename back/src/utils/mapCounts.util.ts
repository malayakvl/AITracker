class MapCountsUtil {
  count<T extends Record<string, any>>(
    rows: (T & {
      count: number;
    })[],
    keyField: keyof T,
  ): Record<string, number> {
    return rows.reduce<Record<string, number>>((acc, row) => {
      const key = String(row[keyField]);
      acc[key] = Number(row.count) || 0;
      return acc;
    }, {});
  }
}

export default new MapCountsUtil();
