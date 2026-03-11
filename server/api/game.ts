import { defineEventHandler, readBody, getQuery } from 'h3'

// Stockage global en mémoire (persiste tant que le serveur tourne)
const games: Record<string, any> = {}

export default defineEventHandler(async (event) => {
    const method = event.method
    const query = getQuery(event)
    const roomId = (query.roomId as string) || ''

    // Récupération de l'état (GET)
    if (method === 'GET') {
        // Si pas de roomId, on retourne la liste des salles actives
        if (!roomId) {
            const activeRooms = Object.entries(games).map(([id, state]: [string, any]) => ({
                id,
                playerCount: state.players?.length || 0,
                updatedAt: state.updatedAt
            })).filter(r => Date.now() - (r.updatedAt || 0) < 3600000) // Uniquement les salles actives depuis moins d'une heure
            return { rooms: activeRooms }
        }
        
        const game = games[roomId]
        if (!game) return { state: null, status: 'NOT_FOUND' }
        return { state: game, status: 'SUCCESS' }
    }

    // Mise à jour de l'état (POST)
    if (method === 'POST') {
        const body = await readBody(event).catch(() => ({}))
        const { action, roomId: bodyRoomId, state } = body
        const targetRoom = roomId || bodyRoomId

        if (!targetRoom) return { error: 'Room ID requis' }

        if (action === 'update' && state) {
            console.log(`[SERVER] Update Room: ${targetRoom} (Players: ${state.players?.length})`)
            games[targetRoom] = {
                ...state,
                updatedAt: Date.now()
            }
            return { success: true }
        }

        if (action === 'reset') {
            delete games[targetRoom]
            return { success: true }
        }
    }

    return { error: 'Méthode non autorisée' }
})
