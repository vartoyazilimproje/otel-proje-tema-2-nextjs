import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const connectionString =
  process.env.DATABASE_URL ?? "postgresql://postgress:postgress@localhost:5432/kog_suit_otel";

function databaseNameFromUrl(url) {
  return new URL(url).pathname.replace("/", "") || "kog_suit_otel";
}

function adminUrlFromUrl(url) {
  const parsed = new URL(url);
  parsed.pathname = "/postgres";
  return parsed.toString();
}

async function run() {
  const databaseName = databaseNameFromUrl(connectionString);
  const admin = new pg.Client({ connectionString: adminUrlFromUrl(connectionString) });
  await admin.connect();
  const exists = await admin.query("select 1 from pg_database where datname = $1", [databaseName]);
  if (exists.rowCount === 0) {
    await admin.query(`create database "${databaseName.replaceAll('"', '""')}"`);
  }
  await admin.end();

  const client = new pg.Client({ connectionString });
  await client.connect();
  const schema = await fs.readFile(path.join(root, "db", "schema.sql"), "utf8");
  const seed = await fs.readFile(path.join(root, "db", "seed.sql"), "utf8");
  await client.query(schema);
  await client.query(seed);
  await client.end();
  console.log("PostgreSQL şeması ve başlangıç verileri hazır.");
}

run().catch(async (error) => {
  console.error(error);
  process.exit(1);
});
