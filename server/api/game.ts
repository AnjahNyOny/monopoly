import { defineEventHandler, readBody, getQuery } from 'h3'

// Stockage global en mémoire (persiste tant que le serveur tourne)
const games: Record<string, any> = {}

export default defineEventHandler(async (event) => {
    const method = event.method
    const query = getQuery(event)
    const roomId = (query.roomId as string) || ''

    // Récupération de l'état (GET)
    if (method === 'GET') {
        if (!roomId) return { error: 'Room ID requis' }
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
