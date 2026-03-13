import { defineEventHandler, readBody } from 'h3';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    const { email, password } = body;

    if (!email || !password) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Email et mot de passe requis',
        });
    }

    const db = useDb();
    
    // Trouver l'utilisateur
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as any;
    
    if (!user || !(await bcrypt.compare(password, user.password))) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Email ou mot de passe incorrect',
        });
    }

    // Créer le token
    const secret = (process.env.JWT_SECRET as string) || 'fallback_secret';
    const token = jwt.sign({ userId: user.id, email: user.email, name: user.name }, secret, { expiresIn: '7d' });

    return {
        success: true,
        user: { 
            id: user.id, 
            email: user.email, 
            name: user.name,
            currentRoomId: user.current_room_id 
        },
        token
    };
});
