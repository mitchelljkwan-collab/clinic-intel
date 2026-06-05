export interface TrendResult {
  keyword: string;
  interest: number;
  sparkline: string;
  error?: string;
}

const SPARK_CHARS = ["▁", "▂", "▃", "▄", "▅", "▆", "▇", "█"];

function valueToSparkChar(value: number, max: number): string {
  if (max === 0) return SPARK_CHARS[0];
  const idx = Math.round((value / max) * (SPARK_CHARS.length - 1));
  return SPARK_CHARS[Math.min(idx, SPARK_CHARS.length - 1)];
}

function buildSparkline(values: number[]): string {
  const slice = values.slice(-8);
  const max = Math.max(...slice, 1);
  return slice.map((v) => valueToSparkChar(v, max)).join("");
}

export async function getTrends(
  keywords: string[],
  geo?: string
): Promise<TrendResult[]> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const googleTrends = require("google-trends-api");
  const targetGeo = geo || "AU-WA";
  const startTime = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);

  const results: TrendResult[] = await Promise.all(
    keywords.map(async (keyword): Promise<TrendResult> => {
      try {
        const raw: string = await googleTrends.interestOverTime({
          keyword,
          startTime,
          geo: targetGeo,
        });

        const parsed = JSON.parse(raw);
        const timelineData: Array<{ value: number[] }> =
          parsed?.default?.timelineData ?? [];

        if (timelineData.length === 0) {
          return {
            keyword,
            interest: 0,
            sparkline: "▁▁▁▁▁▁▁▁",
            error: "No data returned",
          };
        }

        const values = timelineData.map((d) => d.value?.[0] ?? 0);
        const last4 = values.slice(-4);
        const interest =
          last4.length > 0
            ? Math.round(last4.reduce((a, b) => a + b, 0) / last4.length)
            : 0;

        return {
          keyword,
          interest,
          sparkline: buildSparkline(values),
        };
      } catch (e) {
        const message = e instanceof Error ? e.message : String(e);
        return {
          keyword,
          interest: 0,
          sparkline: "────────",
          error: message,
        };
      }
    })
  );

  return results;
}
