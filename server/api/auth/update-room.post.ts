import { defineEventHandler, readBody, getHeader } from 'h3';
import jwt from 'jsonwebtoken';

export default defineEventHandler(async (event) => {
    const authHeader = getHeader(event, 'authorization');
    if (!authHeader) return { success: false };

    const body = await readBody(event);
    const { roomId } = body;

    const token = authHeader.split(' ')[1];
    const secret = (process.env.JWT_SECRET || 'fallback_secret') as string;

    try {
        const decoded = jwt.verify(token, secret) as any;
        const db = useDb();
        db.prepare('UPDATE users SET current_room_id = ? WHERE id = ?').run(roomId, decoded.userId);
        return { success: true };
    } catch (e) {
        return { success: false };
    }
});
