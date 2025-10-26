/**
 * Database Connection
 * Manages SQLite connection with Drizzle ORM
 */

import {drizzle} from 'drizzle-orm/expo-sqlite';
import {openDatabaseSync} from 'expo-sqlite/next';
import * as schema from './schema';

const DATABASE_NAME = 'formforge.db';

// Open SQLite database
const expoDb = openDatabaseSync(DATABASE_NAME);

// Create Drizzle instance
export const db = drizzle(expoDb, {schema});

export type Database = typeof db;
