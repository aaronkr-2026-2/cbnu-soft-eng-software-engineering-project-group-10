import { createHash, randomBytes, scryptSync } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { config } from 'dotenv';
import pg from 'pg';
import sharp from 'sharp';

const inventory = [
  ['phone', 'Black smartphone', 'Electronics'],
  ['watch', 'Silver smartwatch', 'Electronics'],
  ['laptop', 'Silver laptop', 'Electronics'],
  ['earbuds', 'Wireless earbuds in charging case', 'Electronics'],
  ['passport', 'Navy passport booklet', 'ID & Cards'],
  ['student-id', 'Student ID card', 'ID & Cards'],
  ['wallet', 'Brown leather wallet', 'Accessories'],
  ['keys', 'Car key fob', 'Accessories'],
  ['camera', 'Mirrorless camera', 'Electronics'],
  ['headphones', 'Over-ear headphones', 'Electronics'],
  ['tablet', 'Silver tablet', 'Electronics'],
  ['glasses', 'Prescription glasses in hard case', 'Accessories'],
];
const campusLocations = ['Library', 'Student Center', 'Engineering Building'];
const email = 'campusfind-showcase@example.invalid';
const cloud = process.argv.includes('--cloud');
const connectionString = cloud
  ? process.env.CAMPUSFIND_DEMO_DATABASE_URL
  : config({ quiet: true }).parsed?.DATABASE_URL;
if (!connectionString) throw new Error('Set the database URL for the selected environment.');
const databaseUrl = new URL(connectionString);
if (!cloud && databaseUrl.hostname !== '127.0.0.1')
  throw new Error('Local seeding requires a loopback database.');

const db = new pg.Client({ connectionString, connectionTimeoutMillis: 10000 });
try {
  await db.connect();
  await db.query('BEGIN');
  await db.query('SELECT pg_advisory_xact_lock(714013, 1000)');
  const salt = randomBytes(16).toString('hex');
  const hash = 'scrypt:' + salt + ':' + scryptSync(randomBytes(32), salt, 64).toString('hex');
  await db.query('INSERT INTO users(email,password_hash) VALUES($1,$2) ON CONFLICT DO NOTHING', [email, hash]);
  const { rows: [author] } = await db.query('SELECT id FROM users WHERE email=$1', [email]);
  await db.query(
    `INSERT INTO students(user_id,full_name,student_number)
     VALUES($1,'CampusFind Showcase','CF-SHOWCASE') ON CONFLICT (user_id) DO NOTHING`,
    [author.id],
  );
  const { rows: categories } = await db.query('SELECT id,name FROM categories WHERE is_active');
  const { rows: locations } = await db.query('SELECT id,name FROM locations WHERE is_active');
  const reportsByPhoto = inventory.map(() => []);
  for (let pair = 0; pair < 500; pair++) {
    const index = pair % inventory.length;
    const [, item, categoryName] = inventory[index];
    const place = campusLocations[Math.floor(pair / inventory.length) % campusLocations.length];
    const category = categories.find(({ name }) => name === categoryName);
    const location = locations.find(({ name }) => name === place);
    if (!category || !location) throw new Error('Missing demo catalog entries.');
    for (const type of ['lost', 'found']) {
      const id = createHash('sha256').update(`CampusFind showcase 2026/${type}/${pair}`).digest('hex').slice(0, 32);
      reportsByPhoto[index].push({
        id,
        category: category.id,
        location: location.id,
        type,
        title: item + ' · ' + place,
        description: `Fictional demo report with an illustrative photo. ${type === 'lost' ? 'Last seen' : 'Found'} at the ${place}.`,
        days_ago: 1 + pair % 45 + (type === 'lost' ? 1 : 0),
        recovered: pair % 9 === 8,
      });
    }
  }

  let inserted = 0;
  for (const [index, [asset]] of inventory.entries()) {
    const photo = await readFile(new URL(`./demo-photos/${asset}.webp`, import.meta.url));
    const { width, height } = await sharp(photo).metadata();
    const result = await db.query(
      `WITH inserted AS (
         INSERT INTO reports(id,author_id,category_id,location_id,report_type,title,description,occurred_on,status,recovered_at)
         SELECT id,$1,category,location,type,title,description,timezone('Asia/Seoul',now())::date-days_ago,
                CASE WHEN recovered THEN 'recovered' ELSE 'open' END, CASE WHEN recovered THEN now() END
         FROM jsonb_to_recordset($2::jsonb)
           AS p(id uuid, category uuid, location uuid, type text, title text, description text, days_ago integer, recovered boolean)
         ON CONFLICT (id) DO NOTHING
         RETURNING id
       )
       INSERT INTO report_images(report_id,data,width,height)
       SELECT id,$3,$4,$5 FROM inserted`,
      [author.id, JSON.stringify(reportsByPhoto[index]), photo, width, height],
    );
    inserted += result.rowCount;
  }
  await db.query('COMMIT');
  console.log(`Added ${inserted} demo reports with photos. The batch contains 500 Lost and 500 Found reports.`);
} catch (error) {
  await db.query('ROLLBACK').catch(() => undefined);
  console.error('Demo seed failed.', error.code ?? (error.message === 'Missing demo catalog entries.' ? error.message : 'Check database access and migrations.'));
  process.exitCode = 1;
} finally {
  await db.end();
}
