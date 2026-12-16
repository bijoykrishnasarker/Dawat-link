import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import postgres from 'postgres';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error('Missing DATABASE_URL in .env');
  process.exit(1);
}

const sql = postgres(databaseUrl, {
  ssl: 'require',
  connect_timeout: 20,
});

async function main() {
  const migrationPath = path.resolve(
    process.cwd(),
    '../../supabase/migrations/20261121000001_initial_schema.sql'
  );
  const seedPath = path.resolve(process.cwd(), '../../supabase/seed.sql');

  const migrationSql = fs.readFileSync(migrationPath, 'utf8');
  const seedSql = fs.readFileSync(seedPath, 'utf8');

  console.log('[migrate] Applying 20261121000001_initial_schema.sql...');
  await sql.unsafe(migrationSql);

  console.log('[migrate] Applying seed.sql...');
  await sql.unsafe(seedSql);

  const tables = await sql<Array<{ tablename: string }>>`
    SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename
  `;
  const tpls = await sql<Array<{ slug: string; tier: string }>>`
    SELECT slug, tier FROM public.templates ORDER BY sort_order
  `;

  console.log(`SUCCESS: ${tables.length} tables ready ->`, tables.map((t) => t.tablename).join(', '));
  console.log(`SEEDED: ${tpls.length} templates ->`, tpls.map((t) => `${t.slug}[${t.tier}]`).join(', '));
  await sql.end();
}

main().catch(async (err) => {
  console.error('MIGRATE_ERROR:', err instanceof Error ? err.message : err);
  await sql.end();
  process.exit(1);
});
