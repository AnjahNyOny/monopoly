import Database from 'better-sqlite3';
import { join } from 'path';

let db: Database.Database | null = null;

export const useDb = () => {
    if (!db) {
        // Le fichier sera stocké à la racine du projet
        const dbPath = join(process.cwd(), 'monopoly.db');
        db = new Database(dbPath);
        
        // Initialisation des tables
        db.exec(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL,
                name TEXT NOT NULL,
                current_room_id TEXT,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
        
        console.log('[DB] SQLite initialized at', dbPath);
    }
    return db;
};
