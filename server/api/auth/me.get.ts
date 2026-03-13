import { defineEventHandler, getHeader } from 'h3';
import jwt from 'jsonwebtoken';

export default defineEventHandler(async (event) => {
    const authHeader = getHeader(event, 'authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return { user: null };
    }

    const token = authHeader.split(' ')[1];
    const secret = (process.env.JWT_SECRET || 'fallback_secret') as string;

    try {
        const decoded = jwt.verify(token, secret) as any;
        const db = useDb();
        const user = db.prepare('SELECT id, email, name, current_room_id FROM users WHERE id = ?').get(decoded.userId) as any;

        if (!user) return { user: null };

        return {
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                currentRoomId: user.current_room_id
            }
        };
    } catch (e) {
        return { user: null };
    }
});
