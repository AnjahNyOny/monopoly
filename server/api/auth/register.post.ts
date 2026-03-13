import { defineEventHandler, readBody } from 'h3';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    const { email, password, name } = body;

    if (!email || !password || !name) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Champs manquants (email, password, name)',
        });
    }

    const db = useDb();
    
    // Vérifier si l'utilisateur existe déjà
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
        throw createError({
            statusCode: 409,
            statusMessage: 'Cet email est déjà utilisé',
        });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        const result = db.prepare('INSERT INTO users (email, password, name) VALUES (?, ?, ?)')
            .run(email, hashedPassword, name);
        
        const userId = result.lastInsertRowid;
        
        // Créer le token
        const secret = (process.env.JWT_SECRET as string) || 'fallback_secret';
        const token = jwt.sign({ userId, email, name }, secret, { expiresIn: '7d' });

        return {
            success: true,
            user: { id: userId, email, name },
            token
        };
    } catch (e: any) {
        throw createError({
            statusCode: 500,
            statusMessage: e.message,
        });
    }
});
