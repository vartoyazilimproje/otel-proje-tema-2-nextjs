import { Pool, type QueryResult, type QueryResultRow } from "pg";

const connectionString =
  process.env.DATABASE_URL ?? "postgresql://postgress:postgress@localhost:5432/kog_suit_otel";

declare global {
  // eslint-disable-next-line no-var
  var kogSuitPool: Pool | undefined;
}

export const pool =
  global.kogSuitPool ??
  new Pool({
    connectionString,
    max: 10
  });

if (process.env.NODE_ENV !== "production") {
  global.kogSuitPool = pool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = []
): Promise<QueryResult<T>> {
  return pool.query<T>(text, params);
}

export async function maybeQuery<T extends QueryResultRow>(
  text: string,
  params: unknown[] = [],
  fallback: T[] = []
): Promise<T[]> {
  try {
    const result = await query<T>(text, params);
    return result.rows;
  } catch {
    return fallback;
  }
}
