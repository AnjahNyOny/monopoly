import { defineStore } from 'pinia'
import { MADAGASCAR_BOARD, type Tile } from '~/constants/board'
import { CHANCE_CARDS, CHEST_CARDS } from '~/constants/cards'

export interface Player {
    id: string
    name: string
    color: string
    position: number
    money: number
    properties: string[]
    token: string
    isBankrupt: boolean
    isInJail: boolean
    jailTurns: number
    jailCards: number
}

export interface AuctionState {
    initiatorId: string
    offeredPropertyId: string
    offers: { playerId: string, propertyId: string | null, money: number }[]
    status: 'idle' | 'offering' | 'bidding' | 'selecting'
}

export interface BankAuctionState {
    status: 'idle' | 'bidding'
    propertyId: string
    currentBid: number
    highestBidderId: string | null
    activeBidders: string[]
}

export const useGameStore = defineStore('game', {
    state: () => ({
        players: [] as Player[],
        currentPlayerIndex: 0,
        board: JSON.parse(JSON.stringify(MADAGASCAR_BOARD)) as Tile[],
        gameStarted: false,
        lastDiceRoll: [1, 1] as [number, number],
        message: 'Bienvenue à Madagascar !',
        logs: ['Bienvenue à Madagascar !'] as string[],
        currentCardText: '',
        currentCardType: '' as 'chance' | 'chest' | '',
        roomId: '',
        myPlayerId: '',
        isRolling: false,
        hasRolled: false,
        doublesCount: 0,
        isSyncing: false,
        lastSync: 0,
        lastError: '',
        serverPort: '',
        auction: {
            initiatorId: '',
            offeredPropertyId: '',
            offers: [] as { playerId: string, propertyId: string | null, money: number }[],
            status: 'idle' as 'idle' | 'offering' | 'bidding' | 'selecting'
        } as AuctionState,
        bankAuction: {
            status: 'idle',
            propertyId: '',
            currentBid: 0,
            highestBidderId: null,
            activeBidders: []
        } as BankAuctionState,
        serverIp: '74.208.248.17', // IP par défaut du serveur
        activeRooms: [] as { id: string, playerCount: number }[],
        hostId: '',
        pendingPlayers: [] as Player[],
        isWaitingForApproval: false,
        victoryAmount: 0,
        tradeMode: 'always' as 'always' | 'tile_only',
        debt: null as { playerId: string, amount: number, creditorId: string | null } | null
    }),

    getters: {
        currentPlayer: (state): Player => {
            return state.players[state.currentPlayerIndex] || {
                id: '', name: '...', color: '#ccc', token: 'lemur', position: 0, money: 0, properties: [], isBankrupt: true, isInJail: false, jailTurns: 0, jailCards: 0
            }
        },
        currentTile: (state): Tile => {
            const player = state.players[state.currentPlayerIndex]
            const pos = player?.position || 0
            return (state.board[pos] as Tile) || (state.board[0] as Tile)
        },
        isHost: (state) => state.myPlayerId === state.hostId,
        isMyTurn: (state) => {
            const p = state.players[state.currentPlayerIndex]
            return p ? p.id === state.myPlayerId : false
        },
        isMyPlayerInGame: (state) => {
            return state.players.some(p => p.id === state.myPlayerId)
        },
        isGameOver: (state) => {
            if (!state.gameStarted) return false
            const activePlayers = state.players.filter(p => !p.isBankrupt)
            if (activePlayers.length <= 1) return true
            
            if (state.victoryAmount > 0) {
                return state.players.some(p => p.money >= state.victoryAmount)
            }
            return false
        },
        winner: (state): Player | null => {
            if (!state.gameStarted) return null
            
            if (state.victoryAmount > 0) {
                const reachedGoal = state.players.find(p => p.money >= state.victoryAmount)
                if (reachedGoal) return reachedGoal
            }
            
            const activePlayers = state.players.filter(p => !p.isBankrupt)
            if (activePlayers.length === 1) return activePlayers[0] || null
            
            return null
        },
        canBuyCurrentTile: (state): boolean => {
            const tile = (state.board[state.players[state.currentPlayerIndex]?.position || 0] as Tile)
            const player = state.players[state.currentPlayerIndex]
            if (!player || !tile || player.isInJail) return false
            return (tile.type === 'property' || tile.type === 'railroad' || tile.type === 'utility') &&
                !tile.ownerId &&
                player.money >= (tile.price || 0)
        }
    },

    actions: {
        updateServerPort() {
            if (typeof window !== 'undefined') {
                this.serverPort = window.location.port || '80'
                this.serverIp = window.location.hostname
            }
        },

        logAction(msg: string) {
            this.message = msg
            this.logs.unshift(`${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${msg}`)
            if (this.logs.length > 50) this.logs.pop()
        },

        saveSession() {
            if (typeof window !== 'undefined') {
                localStorage.setItem('monopoly_session', JSON.stringify({
                    roomId: this.roomId,
                    myPlayerId: this.myPlayerId
                }))
            }
        },

        async restoreSession() {
            if (typeof window !== 'undefined') {
                const saved = localStorage.getItem('monopoly_session')
                if (saved) {
                    const { roomId, myPlayerId } = JSON.parse(saved)
                    if (roomId && myPlayerId) {
                        this.roomId = roomId
                        this.myPlayerId = myPlayerId
                        await this.getGameState()
                        // Find if player is still in game
                        this.gameStarted = this.players.some(p => p.id === myPlayerId)
                    }
                }
            }
        },

        async createGame(name: string, rId: string, token: string = 'lemur') {
            this.updateServerPort()
            this.roomId = rId.trim().toUpperCase()
            this.myPlayerId = 'p_h_' + Math.random().toString(36).substring(2, 6)
            this.hostId = this.myPlayerId
            const colors = ['#ef4444', '#10b981', '#f8fafc', '#991b1b', '#065f46', '#cbd5e1', '#f43f5e', '#34d399']
            this.players = [{
                id: this.myPlayerId,
                name: name || 'Hôte',
                color: colors[0] || '#e74c3c',
                token: token,
                position: 0,
                money: 1500,
                properties: [],
                isBankrupt: false,
                isInJail: false,
                jailTurns: 0,
                jailCards: 0
            }]
            this.pendingPlayers = []
            this.gameStarted = false
            this.logAction(`${name || 'Hôte'} a créé la salle ${this.roomId}`)
            this.saveSession()
            
            const authStore = useAuthStore()
            await authStore.updateCurrentRoom(this.roomId)
            
            await this.syncGameState()
        },

        async joinGame(name: string, rId: string, token: string = 'lemur') {
            this.updateServerPort()
            this.roomId = rId.trim().toUpperCase()
            this.myPlayerId = 'p_g_' + Math.random().toString(36).substring(2, 6)
            
            // Verify room exists first
            try {
                const res = await $fetch<any>(`/api/game?roomId=${this.roomId}`)
                if (res.status === 'NOT_FOUND') {
                    alert("La salle n'existe pas. Vérifiez le code ou créez-en une !")
                    this.roomId = ''
                    return
                }
                this.players = res.state.players || []
                this.pendingPlayers = res.state.pendingPlayers || []
                this.hostId = res.state.hostId || ''
            } catch (e) {
                console.error("Join verify failed:", e)
            }
            
            if (this.players.length + this.pendingPlayers.length >= 8) {
                alert("Cette salle est pleine !")
                return
            }

            const colors = ['#ef4444', '#10b981', '#f8fafc', '#991b1b', '#065f46', '#cbd5e1', '#f43f5e', '#34d399']
            this.pendingPlayers.push({
                id: this.myPlayerId,
                name: name || 'Invité',
                color: colors[(this.players.length + this.pendingPlayers.length) % 8] || '#3498db',
                token: token,
                position: 0,
                money: 1500,
                properties: [],
                isBankrupt: false,
                isInJail: false,
                jailTurns: 0,
                jailCards: 0
            })
            this.isWaitingForApproval = true
            this.logAction(`${name || 'Invité'} attend l'autorisation de rejoindre`)
            this.saveSession()
            
            const authStore = useAuthStore()
            await authStore.updateCurrentRoom(this.roomId)

            await this.syncGameState()
        },

        async approvePlayer(pId: string) {
            const idx = this.pendingPlayers.findIndex(p => p.id === pId)
            if (idx === -1) return
            
            const player = this.pendingPlayers.splice(idx, 1)[0]
            if (player) {
                this.players.push(player)
                this.logAction(`${player.name} a été autorisé à rejoindre`)
                await this.syncGameState()
            }
        },

        async rejectPlayer(pId: string) {
            const idx = this.pendingPlayers.findIndex(p => p.id === pId)
            if (idx === -1) return
            
            const player = this.pendingPlayers.splice(idx, 1)[0]
            if (player) {
                this.logAction(`${player.name} a été refusé`)
                await this.syncGameState()
            }
        },

        async listRooms() {
            try {
                this.updateServerPort()
                const res = await $fetch<any>(`http://${this.serverIp}:${this.serverPort}/api/game`)
                if (res.rooms) {
                    this.activeRooms = res.rooms
                }
            } catch (e) {
                console.error("Failed to list rooms:", e)
            }
        },

        async rollDice() {
            if (!this.gameStarted || this.isRolling || !this.isMyTurn || this.hasRolled) return
            const player = this.players[this.currentPlayerIndex]
            if (!player) return

            this.isRolling = true
            this.logAction(`🎲 ${player.name} lance les dés...`)
            await this.syncGameState()

            await new Promise(r => setTimeout(r, 1000))
            const d1 = Math.floor(Math.random() * 6) + 1
            const d2 = Math.floor(Math.random() * 6) + 1
            this.lastDiceRoll = [d1, d2]
            const isDouble = d1 === d2

            if (player.isInJail) {
                if (isDouble) {
                    player.isInJail = false
                    player.jailTurns = 0
                    this.logAction(`🔓 ${player.name} a fait un double (${d1}+${d2}) et sort de prison !`)
                } else {
                    player.jailTurns++
                    if (player.jailTurns >= 3) {
                        player.money -= 50
                        player.isInJail = false
                        player.jailTurns = 0
                        this.logAction(`🔓 ${player.name} a fait ${d1}+${d2}, 3ème tentative ratée. Paie 50 Ar de caution et sort de prison (solde: ${player.money} Ar)`)
                    } else {
                        this.logAction(`🔒 ${player.name} a fait ${d1}+${d2}, pas de double. Reste en prison (tentative ${player.jailTurns}/3)`)
                        this.hasRolled = true
                        this.isRolling = false
                        await this.syncGameState()
                        return
                    }
                }
            }

            if (isDouble) {
                this.doublesCount++
            } else {
                this.hasRolled = true
            }

            if (this.doublesCount >= 3) {
                this.logAction(`🚨 ${player.name} a fait 3 doubles de suite ! Direction la prison !`)
                this.goToJail(player)
                this.doublesCount = 0
            } else {
                const total = d1 + d2
                const oldPos = player.position
                player.position = (player.position + total) % 40
                const currentTile = this.board[player.position]
                if (currentTile) {
                    this.logAction(`🎲 ${player.name} a fait un ${total} (${d1}+${d2}) et s'est rendu à ${currentTile.name}${isDouble ? ' ⚡ DOUBLE ! Il rejoue' : ''}`)
                }
                if (player.position < oldPos) {
                    player.money += 200
                    this.logAction(`💰 ${player.name} passe par DÉPART et reçoit 200 Ar (solde: ${player.money} Ar)`)
                }
                // handleTileAction will be called by UI after move animation
            }
            this.isRolling = false
            await this.syncGameState()
        },

        goToJail(player: Player) {
            player.position = 10
            player.isInJail = true
            player.jailTurns = 0
            this.hasRolled = true
            this.logAction(`🚨 ${player.name} est envoyé en prison !`)
            this.syncGameState()
        },

        async payJailFine() {
            const player = this.players[this.currentPlayerIndex]
            if (!this.isMyTurn || !player || !player.isInJail || player.money < 50) return
            player.money -= 50
            player.isInJail = false
            player.jailTurns = 0
            this.logAction(`🔓 ${player.name} paie 50 Ar de caution et sort de prison (solde: ${player.money} Ar)`)
            await this.syncGameState()
        },
        async useJailCard() {
            const player = this.players[this.currentPlayerIndex]
            if (!this.isMyTurn || !player || !player.isInJail || player.jailCards <= 0) return
            player.jailCards--
            player.isInJail = false
            player.jailTurns = 0
            this.logAction(`🔓 ${player.name} utilise une carte de sortie de prison et sort ! (${player.jailCards} carte(s) restante(s))`)
            await this.syncGameState()
        },

        async handleTileAction() {
            const player = this.players[this.currentPlayerIndex]
            if (!player) return
            const tile = this.board[player.position]
            if (!tile) return

            if (tile.type === 'property' || tile.type === 'railroad' || tile.type === 'utility') {
                if (tile.ownerId && tile.ownerId !== player.id && !tile.isMortgaged) {
                    await this.payRent(player, tile)
                }
            } else if (tile.type === 'tax') {
                player.money -= (tile.price || 0)
                this.checkBankruptcy(player, null)
                await this.syncGameState()
            } else if (tile.type === 'go-to-jail') {
                this.goToJail(player)
            } else if (tile.type === 'chance' || tile.type === 'chest') {
                await this.drawCard(tile.type)
            } else if (tile.type === 'auction') {
                await this.initiateTrade()
            }
        },

        async payRent(player: Player, tile: Tile) {
            const owner = this.players.find(p => p.id === tile.ownerId)
            if (!owner || owner.id === player.id) return

            let rentAmount = 0
            if (tile.type === 'property' && tile.rent) {
                const houses = tile.houses || 0
                rentAmount = tile.rent[houses] || tile.rent[0] || 0
                if (houses === 0) {
                    const colorGroup = this.board.filter(t => t.color === tile.color)
                    const ownsAll = colorGroup.every(t => t.ownerId === owner.id && !t.isMortgaged)
                    if (ownsAll) rentAmount *= 2
                }
            } else if (tile.type === 'railroad') {
                const ownedRailroads = this.board.filter(t => t.type === 'railroad' && t.ownerId === owner.id && !t.isMortgaged).length
                rentAmount = 25 * Math.pow(2, ownedRailroads - 1)
            } else if (tile.type === 'utility') {
                const ownedUtilities = this.board.filter(t => t.type === 'utility' && t.ownerId === owner.id && !t.isMortgaged).length
                const rollTotal = this.lastDiceRoll[0] + this.lastDiceRoll[1]
                rentAmount = rollTotal * (ownedUtilities === 2 ? 10 : 4)
            }

            player.money -= rentAmount
            owner.money += rentAmount
            const tileName = tile.name || 'propriété'
            const houses = tile.houses || 0
            const houseInfo = houses > 0 ? (houses === 5 ? ' (hôtel)' : ` (${houses} maison${houses > 1 ? 's' : ''})`) : ''
            this.logAction(`💸 ${player.name} verse ${rentAmount} Ar de loyer à ${owner.name} pour ${tileName}${houseInfo}. ${player.name}: ${player.money} Ar | ${owner.name}: ${owner.money} Ar`)
            this.checkBankruptcy(player, owner)
            await this.syncGameState()
        },

        checkBankruptcy(player: Player, creditor: Player | null) {
            if (player.money < 0) {
                if (this.canPlayerPay(player)) {
                    // Player has assets — enter debt mode so they can sell/mortgage
                    this.debt = {
                        playerId: player.id,
                        amount: Math.abs(player.money),
                        creditorId: creditor ? creditor.id : null
                    }
                    this.logAction(`⚠️ ${player.name} doit ${Math.abs(player.money)} Ar ! Vendez des biens pour payer.`)
                } else {
                    this.declareBankruptcy(player, creditor)
                }
            }
        },

        canPlayerPay(player: Player) {
            const propertyValue = this.board.filter(t => t.ownerId === player.id).reduce((acc, t) => {
                const mort = !t.isMortgaged ? (t.mortgageValue || 0) : 0
                const houses = (t.houses || 0) * ((t.housePrice || 0) / 2)
                return acc + mort + houses
            }, 0)
            return (player.money + propertyValue) >= 0
        },

        async resolveDebt() {
            if (!this.debt) return
            const player = this.players.find(p => p.id === this.debt!.playerId)
            if (!player) return

            if (player.money >= 0) {
                // Debt paid off!
                const creditor = this.debt.creditorId ? this.players.find(p => p.id === this.debt!.creditorId) : null
                if (creditor && this.debt.amount > 0) {
                    // The rent/tax was already deducted, creditor was already credited in payRent
                    // Nothing extra to do here
                }
                this.logAction(`✅ ${player.name} a remboursé sa dette !`)
                this.debt = null
                await this.syncGameState()
            } else if (!this.canPlayerPay(player)) {
                // Can't pay anymore even with assets
                const creditor = this.debt.creditorId ? this.players.find(p => p.id === this.debt!.creditorId) : null
                this.debt = null
                this.declareBankruptcy(player, creditor || null)
                await this.syncGameState()
            }
        },

        async forceDeclareBankruptcy() {
            if (!this.debt) return
            const player = this.players.find(p => p.id === this.debt!.playerId)
            if (!player) return
            const creditor = this.debt.creditorId ? this.players.find(p => p.id === this.debt!.creditorId) : null
            this.debt = null
            this.declareBankruptcy(player, creditor || null)
            await this.syncGameState()
        },

        declareBankruptcy(player: Player, creditor: Player | null) {
            player.isBankrupt = true
            const ownedCount = this.board.filter(t => t.ownerId === player.id).length
            this.logAction(`💀 ${player.name} fait faillite ! Ses ${ownedCount} propriété(s) sont transférée(s) ${creditor ? 'à ' + creditor.name : 'à la banque'}`)

            // Transfer properties
            this.board.forEach(tile => {
                if (tile.ownerId === player.id) {
                    if (creditor) {
                        tile.ownerId = creditor.id
                        creditor.properties.push(tile.id)
                    } else {
                        tile.ownerId = null
                        tile.houses = 0
                        tile.isMortgaged = false
                    }
                }
            })
            // Transfer remaining money to creditor
            if (creditor && player.money > 0) {
                creditor.money += player.money
            }
            player.money = 0
            player.properties = []
            setTimeout(() => this.nextTurn(), 4000)
        },

        async mortgageProperty(tileId: string) {
            const tile = this.board.find(t => t.id === tileId)
            const player = this.players.find(p => p.id === this.myPlayerId)
            if (!tile || !player || tile.ownerId !== this.myPlayerId || tile.isMortgaged) return

            // Monopoly rule: Cannot mortgage if any property in the color group has a house/hotel
            const colorGroup = this.board.filter(t => t.color === tile.color)
            const hasHousesInGroup = colorGroup.some(t => (t.houses || 0) > 0)
            if (hasHousesInGroup) {
                // Return early without mortgaging, UI should prevent this anyway
                return
            }

            tile.isMortgaged = true
            player.money += (tile.mortgageValue || 0)
            this.logAction(`${tile.name} est hypothéqué (+${tile.mortgageValue} Ar).`)
            if (this.debt) await this.resolveDebt()
            else await this.syncGameState()
        },

        async unmortgageProperty(tileId: string) {
            const tile = this.board.find(t => t.id === tileId)
            const player = this.players.find(p => p.id === this.myPlayerId)
            if (!tile || !player || tile.ownerId !== this.myPlayerId || !tile.isMortgaged) return

            const cost = Math.ceil((tile.mortgageValue || 0) * 1.1)
            if (player.money >= cost) {
                player.money -= cost
                tile.isMortgaged = false
                this.logAction(`${tile.name} racheté (-${cost} Ar).`)
                await this.syncGameState()
            }
        },

        async sellHouse(tileId: string) {
            const tile = this.board.find(t => t.id === tileId)
            const player = this.players.find(p => p.id === this.myPlayerId)
            if (!tile || !player || tile.ownerId !== this.myPlayerId || (tile.houses || 0) === 0) return

            const colorGroup = this.board.filter(t => t.color === tile.color)
            const maxHouses = Math.max(...colorGroup.map(t => t.houses || 0))
            if ((tile.houses || 0) < maxHouses) {
                // Uniform selling rule
                return
            }

            player.money += (tile.housePrice || 0) / 2
            tile.houses = (tile.houses || 0) - 1
            const wasHotel = tile.houses === 4
            this.logAction(`🏗️ ${player.name} vend ${wasHotel ? "un HÔTEL" : "une maison"} sur ${tile.name} (+${(tile.housePrice || 0) / 2} Ar).`)
            if (this.debt) await this.resolveDebt()
            else await this.syncGameState()
        },

        // Other core actions remain same as previous step
        async drawCard(type: 'chance' | 'chest') {
            const cards = type === 'chance' ? CHANCE_CARDS : CHEST_CARDS
            const card = cards[Math.floor(Math.random() * cards.length)]
            if (card) { 
                this.currentCardText = card.text; 
                this.currentCardType = type;
                // Defer the action until the user clicks "Continuer"
                await this.syncGameState();
            }
        },
        async dismissCard() {
            if (!this.currentCardText) return;

            const type = this.currentCardType;
            const text = this.currentCardText;
            const cards = type === 'chance' ? CHANCE_CARDS : CHEST_CARDS;
            const card = cards.find(c => c.text === text);
            
            // Clear text immediately to hide modal in UI
            this.currentCardText = '';
            this.currentCardType = '';
            
            const player = this.players[this.currentPlayerIndex];
            const oldPos = player ? player.position : -1;
            
            if (card && player) {
                card.action(this);
            }
            
            // Check if action caused a move
            if (player && player.position !== oldPos) {
                await this.syncGameState();
                return;
            }

            if (this.hasRolled && this.doublesCount === 0) {
                await this.nextTurn();
            } else {
                await this.syncGameState();
            }
        },
        async buyProperty() {
            if (!this.isMyTurn) return
            const p = this.currentPlayer; const t = this.currentTile
            if (t.price && p.money >= t.price && !t.ownerId) {
                p.money -= t.price; t.ownerId = p.id; p.properties.push(t.id)
                this.logAction(`🏡 ${p.name} achète ${t.name} pour ${t.price} Ar (solde: ${p.money} Ar)`)
                await this.syncGameState()
                if (this.hasRolled && this.doublesCount === 0) {
                    // Delay to let animation play before next turn
                    await new Promise(r => setTimeout(r, 2500))
                    await this.nextTurn()
                }
            }
        },
        async skipProperty() {
            if (!this.isMyTurn) return;
            const t = this.currentTile;
            if (t.type === 'property' || t.type === 'railroad' || t.type === 'utility') {
                this.logAction(`⚖️ La banque met ${t.name} aux enchères générales !`);
                this.bankAuction = {
                    status: 'bidding',
                    propertyId: t.id,
                    currentBid: 10,
                    highestBidderId: null,
                    activeBidders: this.players.filter(p => !p.isBankrupt).map(p => p.id)
                };
                await this.syncGameState();
                return;
            }
            if (this.hasRolled && this.doublesCount === 0) await this.nextTurn(); else await this.syncGameState()
        },
        async bidBankAuction(amount: number) {
            if (this.bankAuction.status !== 'bidding') return;
            const player = this.players.find(p => p.id === this.myPlayerId);
            if (!player) return;
            
            const newBid = this.bankAuction.currentBid + amount;
            if (player.money >= newBid) {
                this.bankAuction.currentBid = newBid;
                this.bankAuction.highestBidderId = this.myPlayerId;
                this.logAction(`✋ ${player.name} enchérit à ${newBid} Ar`);
                await this.syncGameState();
            }
        },
        async withdrawBankAuction() {
            if (this.bankAuction.status !== 'bidding') return;
            const player = this.players.find(p => p.id === this.myPlayerId);
            if (!player) return;

            if (!this.bankAuction.activeBidders.includes(this.myPlayerId)) return;

            this.bankAuction.activeBidders = this.bankAuction.activeBidders.filter(id => id !== this.myPlayerId);
            this.logAction(`❌ ${player.name} se couche.`);
            
            if (this.bankAuction.activeBidders.length === 1) {
                // One bidder left — they win if there's been any bid
                if (this.bankAuction.highestBidderId) {
                    const winner = this.players.find(p => p.id === this.bankAuction.highestBidderId);
                    if (winner) {
                        await this.resolveBankAuction(winner);
                        return;
                    }
                }
                // Last bidder but no bid was placed: they can still bid or fold
            } else if (this.bankAuction.activeBidders.length === 0) {
                // Everyone folded
                this.logAction(`💨 Personne n'a enchéri, la propriété reste à la banque.`);
                this.bankAuction.status = 'idle';
                if (this.isMyTurn) {
                    if (this.hasRolled && this.doublesCount === 0) await this.nextTurn(); else await this.syncGameState();
                } else {
                    await this.syncGameState();
                }
                return;
            }
            await this.syncGameState();
        },
        async resolveBankAuction(winner: Player) {
            const tile = this.board.find(t => t.id === this.bankAuction.propertyId);
            if (tile && (tile.type === 'property' || tile.type === 'railroad' || tile.type === 'utility')) {
                winner.money -= this.bankAuction.currentBid;
                tile.ownerId = winner.id;
                winner.properties.push(tile.id);
                this.logAction(`🎉 ${winner.name} remporte ${tile.name} pour ${this.bankAuction.currentBid} Ar aux enchères !`);
            }
            this.bankAuction.status = 'idle';
            if (this.isMyTurn) {
                if (this.hasRolled && this.doublesCount === 0) await this.nextTurn(); else await this.syncGameState();
            } else {
                await this.syncGameState();
            }
        },
        async buildHouse(tileId: string) {
            const tile = this.board.find(t => t.id === tileId)
            const player = this.players.find(p => p.id === this.myPlayerId)
            if (!tile || !player || !tile.housePrice || tile.ownerId !== this.myPlayerId) return
            
            const colorGroup = this.board.filter(t => t.color === tile.color)
            const ownsAll = colorGroup.every(t => t.ownerId === this.myPlayerId && !t.isMortgaged)
            const minHouses = Math.min(...colorGroup.map(t => t.houses || 0))
            
            if (ownsAll && player.money >= tile.housePrice && (tile.houses || 0) < 5 && (tile.houses || 0) === minHouses) {
                player.money -= tile.housePrice
                tile.houses = (tile.houses || 0) + 1
                const isHotel = tile.houses === 5
                const totalHouses = colorGroup.reduce((sum, t) => sum + (t.houses || 0), 0)
                this.logAction(`🏗️ ${player.name} construit ${isHotel ? 'un hôtel' : 'une maison'} sur ${tile.name} pour ${tile.housePrice} Ar (${totalHouses} bâtiment(s) dans le groupe, solde: ${player.money} Ar)`)
                await this.syncGameState()
            }
        },

        // Auction / Trade Actions
        async initiateTrade() {
            if (!this.isMyTurn) return
            if (this.auction.status !== 'idle') return
            // Player can open trade interface anytime during their turn
            this.auction.initiatorId = this.myPlayerId
            this.auction.status = 'offering'
            this.auction.offeredPropertyId = ''
            this.auction.offers = []
            await this.syncGameState()
        },
        async startAuction(propertyId: string) {
            this.auction = {
                initiatorId: this.myPlayerId,
                offeredPropertyId: propertyId,
                offers: [],
                status: 'bidding'
            }
            const prop = this.board.find(t => t.id === propertyId)
            this.logAction(`📢 ${this.currentPlayer.name} met aux enchères ${prop?.name} !`)
            await this.syncGameState()
        },
        async proposeTrade(targetPropertyId: string | null, money: number = 0) {
            if (this.auction.status !== 'bidding') return
            const me = this.players.find(p => p.id === this.myPlayerId)
            if (!me) return
            
            // Validation
            if (money < 0) return
            if (money > me.money) money = me.money // Force cap to available cash
            if (!targetPropertyId && money <= 0) return // Cannot send empty offer

            // Remove existing offer from this player
            this.auction.offers = this.auction.offers.filter(o => o.playerId !== this.myPlayerId)
            this.auction.offers.push({ playerId: this.myPlayerId, propertyId: targetPropertyId, money })
            await this.syncGameState()
        },
        async acceptTrade(offer: { playerId: string, propertyId: string | null, money: number }) {
            const receiver = this.players.find(p => p.id === offer.playerId)
            const initiator = this.players.find(p => p.id === this.auction.initiatorId)
            const propInitiator = this.board.find(t => t.id === this.auction.offeredPropertyId)
            const propOffer = offer.propertyId ? this.board.find(t => t.id === offer.propertyId) : null

            if (receiver && initiator && propInitiator) {
                // Exchange Money
                if (offer.money > 0 && receiver.money >= offer.money) {
                    receiver.money -= offer.money
                    initiator.money += offer.money
                }

                // Swap ownership of initiator's property
                propInitiator.ownerId = receiver.id
                initiator.properties = initiator.properties.filter(id => id !== propInitiator.id)
                receiver.properties.push(propInitiator.id)
                
                // Swap ownership of receiver's property (if offered)
                if (propOffer) {
                    propOffer.ownerId = initiator.id
                    receiver.properties = receiver.properties.filter(id => id !== propOffer.id)
                    initiator.properties.push(propOffer.id)
                    
                    if (offer.money > 0) {
                        this.logAction(`🤝 DEAL : ${initiator.name} échange ${propInitiator.name} contre ${propOffer.name} et ${offer.money} Ar de ${receiver.name} !`)
                    } else {
                        this.logAction(`🤝 DEAL : ${initiator.name} échange ${propInitiator.name} contre ${propOffer.name} de ${receiver.name} !`)
                    }
                } else {
                    this.logAction(`🤝 ACHAT : ${initiator.name} vend ${propInitiator.name} pour ${offer.money} Ar à ${receiver.name} !`)
                }

                this.auction.status = 'idle'
                await this.syncGameState()
            }
        },
        async cancelAuction() {
            this.auction.status = 'idle'
            await this.syncGameState()
        },
        async syncGameState() {
            if (!this.roomId || this.isSyncing) return
            this.isSyncing = true
            try {
                const s = {
                    players: JSON.parse(JSON.stringify(this.players)),
                    currentPlayerIndex: this.currentPlayerIndex, 
                    board: JSON.parse(JSON.stringify(this.board)),
                    gameStarted: this.gameStarted, 
                    lastDiceRoll: this.lastDiceRoll, 
                    message: this.message,
                    logs: this.logs,
                    currentCardText: this.currentCardText, 
                    currentCardType: this.currentCardType,
                    hasRolled: this.hasRolled, 
                    doublesCount: this.doublesCount,
                    auction: JSON.parse(JSON.stringify(this.auction)),
                    bankAuction: JSON.parse(JSON.stringify(this.bankAuction)),
                    hostId: this.hostId,
                    pendingPlayers: JSON.parse(JSON.stringify(this.pendingPlayers)),
                    victoryAmount: this.victoryAmount,
                    tradeMode: this.tradeMode,
                    debt: this.debt ? JSON.parse(JSON.stringify(this.debt)) : null
                }
                await $fetch('/api/game', { method: 'POST', body: { action: 'update', roomId: this.roomId, state: s } })
                this.lastSync = Date.now()
                this.updateServerPort()
            } catch (e) { console.error(e) } finally { this.isSyncing = false }
        },
        async getGameState() {
            if (!this.roomId || this.isRolling || this.isSyncing) return
            this.isSyncing = true
            try {
                const res = await $fetch(`/api/game?roomId=${this.roomId}&t=${Date.now()}`) as any
                
                if (res?.status === 'NOT_FOUND' && this.roomId) {
                    this.roomId = ''
                    this.myPlayerId = ''
                    this.gameStarted = false
                    localStorage.removeItem('monopoly_session')
                    alert("La salle a été supprimée ou n'existe plus.")
                    return
                }

                if (res?.state) {
                    const s = res.state
                    this.players = s.players || []; this.currentPlayerIndex = s.currentPlayerIndex || 0
                    this.board = s.board || this.board; this.gameStarted = s.gameStarted || false
                    this.lastDiceRoll = s.lastDiceRoll || [1, 1]; this.message = s.message || this.message
                    this.logs = s.logs || []; 
                    this.currentCardText = s.currentCardText || '';
                    this.currentCardType = s.currentCardType || '';
                    this.hasRolled = s.hasRolled ?? false
                    this.doublesCount = s.doublesCount ?? 0;
                    this.auction = s.auction || { initiatorId: '', offeredPropertyId: '', offers: [], status: 'idle' }
                    this.bankAuction = s.bankAuction || { status: 'idle', propertyId: '', currentBid: 0, highestBidderId: null, activeBidders: [] }
                    this.victoryAmount = s.victoryAmount || 0
                    this.tradeMode = s.tradeMode || 'always'
                    this.debt = s.debt || null
                    
                    if (s.hostId) this.hostId = s.hostId
                    this.pendingPlayers = s.pendingPlayers || []
                    
                    if (this.isWaitingForApproval && this.players.some(p => p.id === this.myPlayerId)) {
                        this.isWaitingForApproval = false
                    }
                    else if (this.isWaitingForApproval && res.status === 'SUCCESS') {
                        const inPlayers = this.players.some(p => p.id === this.myPlayerId)
                        const inPending = this.pendingPlayers.some(p => p.id === this.myPlayerId)
                        if (!inPlayers && !inPending) {
                            this.isWaitingForApproval = false
                            this.roomId = ''
                            alert("Votre demande d'ajout a été refusée par l'hôte.")
                        }
                    }
                    this.lastSync = Date.now()
                }
                this.updateServerPort()
            } catch (e) { console.error(e) } finally { this.isSyncing = false }
        },
        async nextTurn() {
            this.hasRolled = false; this.doublesCount = 0
            this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length
            if (this.players[this.currentPlayerIndex]?.isBankrupt && !this.isGameOver) {
                await this.nextTurn()
            } else {
                const props = this.board.filter(t => t.ownerId === this.currentPlayer.id).length
                this.logAction(`▶️ C'est au tour de ${this.currentPlayer.name} (${this.currentPlayer.money} Ar, ${props} propriété${props > 1 ? 's' : ''})`)
                await this.syncGameState()
            }
        },
        async deleteRoom() {
            if (!this.roomId || !this.isHost) return
            
            if (confirm("Voulez-vous vraiment supprimer cette salle ? Tous les joueurs seront déconnectés.")) {
                try {
                    await $fetch(`/api/game`, {
                        method: 'POST',
                        body: { action: 'reset', roomId: this.roomId }
                    })
                    this.logAction(`La salle ${this.roomId} a été supprimée par l'hôte`)
                    this.roomId = ''
                    this.myPlayerId = ''
                    this.gameStarted = false
                    localStorage.removeItem('monopoly_session')
                    
                    const authStore = useAuthStore()
                    await authStore.updateCurrentRoom(null)
                } catch (e) {
                    console.error("Failed to delete room:", e)
                }
            }
        },

        async quitGame() {
            if (!this.roomId) return

            this.logAction(`${this.currentPlayer.name} a quitté la partie`)

            // Restore properties to bank
            this.board.forEach(tile => {
                if (tile.ownerId === this.myPlayerId) {
                    tile.ownerId = null
                    tile.houses = 0
                    tile.isMortgaged = false
                }
            })

            // Find and remove self
            const myIdx = this.players.findIndex(p => p.id === this.myPlayerId)
            if (myIdx !== -1) {
                const wasMyTurn = this.currentPlayerIndex === myIdx
                this.players.splice(myIdx, 1)

                if (this.players.length > 0) {
                    if (wasMyTurn) {
                        this.currentPlayerIndex = this.currentPlayerIndex % this.players.length
                        this.hasRolled = false
                        this.doublesCount = 0
                    } else if (this.currentPlayerIndex > myIdx) {
                        this.currentPlayerIndex--
                    }
                    await this.syncGameState()
                }
            }

            // Clear local state
            this.roomId = ''
            this.myPlayerId = ''
            this.gameStarted = false
            if (typeof window !== 'undefined') {
                localStorage.removeItem('monopoly_session')
                
                const authStore = useAuthStore()
                await authStore.updateCurrentRoom(null)

                window.location.reload() // Force reload to go back to setup
            }
        }
    }
})
