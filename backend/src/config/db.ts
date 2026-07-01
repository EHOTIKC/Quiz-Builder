import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import BetterSqlite3 from 'better-sqlite3';
import path from 'path';

const projectRoot = process.env.INIT_CWD || process.cwd();
const databaseFile = path.resolve(projectRoot, 'backend/prisma/dev.db');

const sqlite = new BetterSqlite3(databaseFile);
const adapter = new PrismaBetterSqlite3({ url: `file:${databaseFile}` }, sqlite as any);

export const prisma = new PrismaClient({ adapter: adapter as any });