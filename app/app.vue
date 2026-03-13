<script setup lang="ts">
import { useGameStore } from '~/stores/game'
import { useAuthStore } from '~/stores/auth'
import gsap from 'gsap'

const gameStore = useGameStore()
const authStore = useAuthStore()

const playerName = ref('')
const email = ref('')
const password = ref('')
const isRegistering = ref(false)
const authError = ref('')
const selectedToken = ref('lemur-madagascar')
const isGuestMode = ref(false)

const selectedTokenName = computed(() => {
    const token = availableTokens.find(t => t.id === selectedToken.value)
    return token ? token.name : "Aucun"
})

const availableTokens = [
    { id: 'angler-fish', name: 'Baudroie', icon: '/images/tokens/angler-fish.svg' },
    { id: 'anteater', name: 'Fourmilier', icon: '/images/tokens/anteater.svg' },
    { id: 'baboon', name: 'Babouin', icon: '/images/tokens/baboon.svg' },
    { id: 'bear', name: 'Ours', icon: '/images/tokens/bear.svg' },
    { id: 'beaver', name: 'Castor', icon: '/images/tokens/beaver.svg' },
    { id: 'bee', name: 'Abeille', icon: '/images/tokens/bee.svg' },
    { id: 'bison', name: 'Bison', icon: '/images/tokens/bison.svg' },
    { id: 'boar', name: 'Sanglier', icon: '/images/tokens/boar.svg' },
    { id: 'butterfly-insect', name: 'Papillon', icon: '/images/tokens/butterfly-insect.svg' },
    { id: 'butterfly', name: 'Papillon', icon: '/images/tokens/butterfly.svg' },
    { id: 'capybara', name: 'Capybara', icon: '/images/tokens/capybara.svg' },
    { id: 'cat', name: 'Chat', icon: '/images/tokens/cat.svg' },
    { id: 'centipede-insect', name: 'Mille-pattes', icon: '/images/tokens/centipede-insect.svg' },
    { id: 'chameleon', name: 'Caméléon', icon: '/images/tokens/chameleon.svg' },
    { id: 'chimpanzee', name: 'Chimpanzé', icon: '/images/tokens/chimpanzee.svg' },
    { id: 'cow', name: 'Vache', icon: '/images/tokens/cow.svg' },
    { id: 'crab', name: 'Crabe', icon: '/images/tokens/crab.svg' },
    { id: 'crocodile', name: 'Crocodie', icon: '/images/tokens/crocodile.svg' },
    { id: 'deer', name: 'Cerf', icon: '/images/tokens/deer.svg' },
    { id: 'dolphin', name: 'Dauphin', icon: '/images/tokens/dolphin.svg' },
    { id: 'dove', name: 'Colombe', icon: '/images/tokens/dove.svg' },
    { id: 'dragonfly', name: 'Libellule', icon: '/images/tokens/dragonfly.svg' },
    { id: 'eagle', name: 'Aigle', icon: '/images/tokens/eagle.svg' },
    { id: 'elephant', name: 'Éléphant', icon: '/images/tokens/elephant.svg' },
    { id: 'fennec', name: 'Fennec', icon: '/images/tokens/fennec.svg' },
    { id: 'flounder', name: 'Flet', icon: '/images/tokens/flounder.svg' },
    { id: 'fly', name: 'Mouche', icon: '/images/tokens/fly.svg' },
    { id: 'fox', name: 'Renard', icon: '/images/tokens/fox.svg' },
    { id: 'frog', name: 'Grenouille', icon: '/images/tokens/frog.svg' },
    { id: 'goat-1', name: 'Bic', icon: '/images/tokens/goat-1.svg' },
    { id: 'goat', name: 'Chèvre', icon: '/images/tokens/goat.svg' },
    { id: 'goldfish', name: 'Poisson Rouge', icon: '/images/tokens/goldfish.svg' },
    { id: 'guinea-pig', name: "Cochon d'Inde", icon: '/images/tokens/guinea-pig.svg' },
    { id: 'hedgehog', name: 'Hérisson', icon: '/images/tokens/hedgehog.svg' },
    { id: 'hippopotamus', name: 'Hippo', icon: '/images/tokens/hippopotamus.svg' },
    { id: 'horse', name: 'Cheval', icon: '/images/tokens/horse.svg' },
    { id: 'hyena', name: 'Hyène', icon: '/images/tokens/hyena.svg' },
    { id: 'kangaroo', name: 'Kangourou', icon: '/images/tokens/kangaroo.svg' },
    { id: 'koala', name: 'Koala', icon: '/images/tokens/koala.svg' },
    { id: 'lemur-madagascar', name: 'Lémur', icon: '/images/tokens/lemur-madagascar.svg' },
    { id: 'lion', name: 'Lion', icon: '/images/tokens/lion.svg' },
    { id: 'llama', name: 'Llama', icon: '/images/tokens/llama.svg' },
    { id: 'mink', name: 'Vison', icon: '/images/tokens/mink.svg' },
    { id: 'mole', name: 'Taupe', icon: '/images/tokens/mole.svg' },
    { id: 'moray', name: 'Murène', icon: '/images/tokens/moray.svg' },
    { id: 'mosquito', name: 'Moustique', icon: '/images/tokens/mosquito.svg' },
    { id: 'mouse', name: 'Souris', icon: '/images/tokens/mouse.svg' },
    { id: 'orca', name: 'Orque', icon: '/images/tokens/orca.svg' },
    { id: 'owl', name: 'Hibou', icon: '/images/tokens/owl.svg' },
    { id: 'panda-bear-panda', name: 'Panda', icon: '/images/tokens/panda-bear-panda.svg' },
    { id: 'penguin-bird', name: 'Manchot', icon: '/images/tokens/penguin-bird.svg' },
    { id: 'perch-fish', name: 'Perche', icon: '/images/tokens/perch-fish.svg' },
    { id: 'pig', name: 'Cochon', icon: '/images/tokens/pig.svg' },
    { id: 'pike-fish', name: 'Brochet', icon: '/images/tokens/pike-fish.svg' },
    { id: 'piranha-fish', name: 'Piranha', icon: '/images/tokens/piranha-fish.svg' },
    { id: 'platypus', name: 'Ornithorynque', icon: '/images/tokens/platypus.svg' },
    { id: 'rabbit', name: 'Lapin', icon: '/images/tokens/rabbit.svg' },
    { id: 'raccoon', name: 'Raton Laveur', icon: '/images/tokens/raccoon.svg' },
    { id: 'salmon', name: 'Saumon', icon: '/images/tokens/salmon.svg' },
    { id: 'scorpio-insect', name: 'Scorpion', icon: '/images/tokens/scorpio-insect.svg' },
    { id: 'sea-urchin', name: 'Oursin', icon: '/images/tokens/sea-urchin.svg' },
    { id: 'seal', name: 'Phoque', icon: '/images/tokens/seal.svg' },
    { id: 'shark', name: 'Requin', icon: '/images/tokens/shark.svg' },
    { id: 'sheep', name: 'Mouton', icon: '/images/tokens/sheep.svg' },
    { id: 'shrimp-shrimp', name: 'Crevette', icon: '/images/tokens/shrimp-shrimp.svg' },
    { id: 'silverfish', name: "Poisson d'argent", icon: '/images/tokens/silverfish.svg' },
    { id: 'skunk', name: 'Moufette', icon: '/images/tokens/skunk.svg' },
    { id: 'sloth', name: 'Paresseux', icon: '/images/tokens/sloth.svg' },
    { id: 'snake', name: 'Serpent', icon: '/images/tokens/snake.svg' },
    { id: 'spider', name: 'Araignée', icon: '/images/tokens/spider.svg' },
    { id: 'squid', name: 'Calmar', icon: '/images/tokens/squid.svg' },
    { id: 'squirrel', name: 'Écureuil', icon: '/images/tokens/squirrel.svg' },
    { id: 'starfish', name: 'Étoile de mer', icon: '/images/tokens/starfish.svg' },
    { id: 'swordfish', name: 'Espadon', icon: '/images/tokens/swordfish.svg' },
    { id: 'tiger', name: 'Tigre', icon: '/images/tokens/tiger.svg' },
    { id: 'tuna-fish', name: 'Thon', icon: '/images/tokens/tuna-fish.svg' },
    { id: 'turtle', name: 'Tortue', icon: '/images/tokens/turtle.svg' },
    { id: 'wasp', name: 'Guêpe', icon: '/images/tokens/wasp.svg' },
    { id: 'wolf', name: 'Loup', icon: '/images/tokens/wolf.svg' },
    { id: 'zander-fish', name: 'Sandre', icon: '/images/tokens/zander-fish.svg' }
]
const roomId = ref('MADA-1')
const selectedPropertyId = ref<string | null>(null)
const selectedTradePropertyId = ref<string | null>(null)
const tradeMoneyOffer = ref<number>(0)
const isAnimatingDice = ref(false)
const sidePanelExpanded = ref(false)
const showQuitModal = ref(false)
const showCardModal = ref(false)
const isCardFlipped = ref(false)
const showVictoryModal = ref(false)

const victoryOptions = [
    { label: '🏆 Classique (Survie)', value: 0 },
    { label: '🎯 2 000 Ar', value: 2000 },
    { label: "Course à 5 000 Ar", value: 5000 },
    { label: "Course à 10 000 Ar", value: 10000 },
    { label: '🎯 25 000 Ar', value: 25000 },
]
const tradeOptions = [
    { label: "Libre (à chaque tour)", value: "always" },
    { label: "Marché aux Enchères uniquement", value: "tile_only" }
]

// Watch for game over to show victory modal
watch(() => gameStore.isGameOver, (isOver) => {
    if (isOver) {
        showVictoryModal.value = true
        // Trigger some celebratory sound or effect if possible
    } else {
        showVictoryModal.value = false
    }
})

// Watch for card draws to trigger a flip animation
watch(() => gameStore.currentCardText, async (newText) => {
    if (newText) {
        showCardModal.value = true
        isCardFlipped.value = false
        // Slower flip to ensure overlay is ready
        setTimeout(() => { if (gameStore.currentCardText) isCardFlipped.value = true }, 800)
    } else {
        isCardFlipped.value = false
        // Ensure modal closing animation completes before hiding overlay
        setTimeout(() => { if (!gameStore.currentCardText) showCardModal.value = false }, 500)
    }
})

// Token animation state
const animatingPositions = ref<number[]>([])
const isTokenMoving = ref(false)
const floatingNotes = ref<{id: number, text: string, color: string, x: number, y: number}[]>([])
const centerEvent = ref<{text: string, icon: string, type: string, subText?: string} | null>(null)
let noteId = 0

const isMobileMenuOpen = ref(false)

const triggerCenterEvent = (text: string, icon: string, type: string, duration = 2800, subText?: string) => {
    centerEvent.value = { text, icon, type, subText }
    setTimeout(() => {
        centerEvent.value = null
    }, duration)
}

const triggerMoneyEffect = (text: string, color: string, targetSelector: string) => {
    const el = document.querySelector(targetSelector)
    if (!el) return
    
    const isPositive = !text.startsWith('-')
    
    // Distinct base element animation
    if (isPositive) {
        gsap.to(el, { scale: 1.15, y: -8, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out" })
    } else {
        gsap.to(el, { x: -8, duration: 0.08, yoyo: true, repeat: 5, ease: "linear" })
    }

    const rect = el.getBoundingClientRect()
    const id = noteId++
    
    const startY = isPositive ? rect.top - 10 : rect.top + window.scrollY + 10;
    const startX = rect.left + window.scrollX + rect.width / 2;
    
    floatingNotes.value.push({
        id,
        text,
        color,
        x: startX,
        y: startY
    })

    setTimeout(() => {
        const noteEl = document.querySelector(`.floating-note-${id}`)
        if (noteEl) {
            if (isPositive) {
                gsap.to(noteEl, {
                    y: "-=80",
                    scale: 1.3,
                    opacity: 0,
                    duration: 1.8,
                    ease: "power2.out",
                    onComplete: () => {
                        floatingNotes.value = floatingNotes.value.filter(n => n.id !== id)
                    }
                })
            } else {
                gsap.to(noteEl, {
                    y: "+=50",
                    scale: 0.8,
                    opacity: 0,
                    duration: 1.5,
                    ease: "power1.in",
                    onComplete: () => {
                        floatingNotes.value = floatingNotes.value.filter(n => n.id !== id)
                    }
                })
            }
        }
    }, 50)
}


// Watch for money changes to trigger animations with staggering for transfers
watch(() => gameStore.players.map(p => p.money), (newMoney, oldMoney) => {
    if (!oldMoney) return
    
    const changes: {idx: number, diff: number}[] = []
    newMoney.forEach((money, i) => {
        const oldM = oldMoney[i]
        if (oldM !== undefined && money !== oldM) {
            changes.push({ idx: i, diff: money - oldM })
        }
    })

    if (changes.length === 0) return

    // If exactly two players changed and amounts are opposite, it's a transfer (rent)
    if (changes.length === 2 && changes[0] && changes[1] && Math.abs(changes[0].diff) === Math.abs(changes[1].diff)) {
        const payer = changes.find(c => c.diff < 0)
        const receiver = changes.find(c => c.diff > 0)
        
        if (payer && receiver) {
            // Trigger payer immediately if it's ME
            if (gameStore.players[payer.idx]?.id === gameStore.myPlayerId) {
                triggerMoneyEffect(`${payer.diff} Ar`, '#ef4444', `.player-card-luxe:nth-child(${payer.idx + 1})`)
            }
            
            // Trigger receiver if it's ME (possibly delayed)
            if (gameStore.players[receiver.idx]?.id === gameStore.myPlayerId) {
                setTimeout(() => {
                    triggerMoneyEffect(`+${receiver.diff} Ar`, '#10b981', `.player-card-luxe:nth-child(${receiver.idx + 1})`)
                }, 800)
            }
            return
        }
    }

    // Default behavior for other changes (tax, go, etc.)
    changes.forEach(change => {
        // Only show floating notes if it's MY note (local player)
        const p = gameStore.players[change.idx]
        if (!p || p.id !== gameStore.myPlayerId) return
        
        const color = change.diff > 0 ? '#10b981' : '#ef4444'
        const sign = change.diff > 0 ? '+' : ''
        triggerMoneyEffect(`${sign}${change.diff} Ar`, color, `.player-card-luxe:nth-child(${change.idx + 1})`)
    })
}, { deep: true })

watch(() => gameStore.logs[0], async (newLog) => {
    if (!newLog) return
    
    // Some events should wait for movement to end
    const moveEvents = ['achète', 'verse', 'passe par DÉPART', 'va en prison', 'est en faillite', 'DOUBLE !']
    const isMoveEvent = moveEvents.some(m => newLog.includes(m))
    
    if (isMoveEvent && isTokenMoving.value) {
        while (isTokenMoving.value) await new Promise(r => setTimeout(r, 100))
        await new Promise(r => setTimeout(r, 400))
    }

    // Only show center effects to the current player or involved players
    if (!gameStore.isMyTurn && !newLog.includes(gameStore.players.find(p => p.id === gameStore.myPlayerId)?.name || 'NONE')) {
        return
    }

    // Pattern matching for center events
    // Strip timestamp from log (format: "HH:MM - message")
    const logMsg = newLog.replace(/^\d{2}:\d{2}\s*-\s*/, '')

    // Further strip leading emojis for regex matching
    const cleanMsg = logMsg.replace(/^[\u{1F300}-\u{1FAD6}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{200D}\u{20E3}\u{E0020}-\u{E007F}\u2705\u26A0\uFE0F\u25B6\uFE0F]+\s*/u, '')

    if (logMsg.includes('DOUBLE') && logMsg.includes('!')) {
        triggerCenterEvent('DOUBLE !', 'fluent-emoji:game-die', 'double')
    } else if (logMsg.includes('achète')) {
        const match = cleanMsg.match(/(.*?) achète (.*?) pour (\d+) Ar/)
        if (match) {
            triggerCenterEvent('VENDU !', 'fluent-emoji:house-with-garden', 'buy', 3000, `${match[1]} a acquis ${match[2]}`)
            const buyerIdx = gameStore.players.findIndex(p => p.name === match[1])
            if (buyerIdx !== -1) {
                triggerMoneyEffect(`-${match[3]} Ar`, '#ef4444', `.token-player-${buyerIdx}`)
            }
        } else {
            triggerCenterEvent('VENDU !', 'fluent-emoji:house-with-garden', 'buy')
        }
    } else if (logMsg.includes('verse')) {
        const match = cleanMsg.match(/(.*?) verse (\d+) Ar à (.*?) —/)
        if (match) {
            triggerCenterEvent('LOYER', 'fluent-emoji:money-bag', 'rent', 3000, `${match[1]} ➔ ${match[3]} (${match[2]} Ar)`)
            const payerIdx = gameStore.players.findIndex(p => p.name === match[1])
            const receiverIdx = gameStore.players.findIndex(p => p.name === match[3])
            if (payerIdx !== -1) {
                triggerMoneyEffect(`-${match[2]} Ar`, '#ef4444', `.token-player-${payerIdx}`)
            }
            if (receiverIdx !== -1) {
                triggerMoneyEffect(`+${match[2]} Ar`, '#10b981', `.token-player-${receiverIdx}`)
            }
        } else {
            triggerCenterEvent('LOYER PAYÉ', 'fluent-emoji:money-bag', 'rent')
        }
    } else if (logMsg.includes('passe par DÉPART')) {
        const match = cleanMsg.match(/(.*?) passe par DÉPART/)
        triggerCenterEvent('DÉPART', 'fluent-emoji:dollar-banknote', 'go', 2200, match ? `${match[1]} encaisse +200 Ar` : '')
    } else if (logMsg.includes('va en prison')) {
        triggerCenterEvent('EN PRISON', 'fluent-emoji:police-car-light', 'jail')
    } else if (logMsg.includes('est en faillite')) {
        const match = logMsg.match(/💀 (.*) est en faillite/)
        triggerCenterEvent('FAILLITE !', 'fluent-emoji:skull', 'bankrupt', 5000, match ? `${match[1]} a tout perdu` : '')
    } else if (logMsg.includes('construit')) {
        triggerCenterEvent('CONSTRUCTION', 'fluent-emoji:building-construction', 'build')
    } else if (logMsg.includes('paie la caution') || logMsg.includes('carte de sortie de prison')) {
        triggerCenterEvent('LIBÉRÉ !', 'fluent-emoji:unlocked', 'free', 2500)
    } else if (logMsg.includes('remboursé sa dette')) {
        triggerCenterEvent('DETTE PAYÉE !', 'fluent-emoji:check-mark-button', 'debt-paid', 2500)
    }

    // Visual effects on tiles
    if (logMsg.includes('passe par DÉPART')) {
        gsap.to('.t-0', { scale: 1.2, duration: 0.3, yoyo: true, repeat: 1 })
    }
    if (logMsg.includes('achète')) {
        const p = gameStore.players[gameStore.currentPlayerIndex]
        if (p) {
            gsap.to(`.t-${p.position}`, { 
                backgroundColor: '#ef4444', 
                duration: 0.4, 
                yoyo: true, 
                repeat: 1 
            })
        }
    }
}, { immediate: true })

onMounted(async () => {
    await authStore.init()
    if (authStore.user) {
        playerName.value = authStore.user.name
        // Si l'utilisateur est déjà dans une salle, on tente de la rejoindre automatiquement
        if (authStore.user.currentRoomId && !gameStore.roomId) {
            roomId.value = authStore.user.currentRoomId
            await joinRoom()
        }
    }
})

watch(() => authStore.user, (newUser) => {
    if (newUser) playerName.value = newUser.name
})

const handleAuth = async () => {
    authError.value = ''
    let res
    if (isRegistering.value) {
        res = await authStore.register(email.value, password.value, playerName.value)
    } else {
        res = await authStore.login(email.value, password.value)
    }
    
    if (res.success) {
        email.value = ''
        password.value = ''
    } else {
        authError.value = res.message
    }
}

const createRoom = async () => {
    if (playerName.value && roomId.value) {
        await gameStore.createGame(playerName.value, roomId.value, selectedToken.value)
    }
}

const joinRoom = async () => {
    if (playerName.value && roomId.value) {
        await gameStore.joinGame(playerName.value, roomId.value, selectedToken.value)
    }
}

const generateRoomId = () => {
    roomId.value = Math.random().toString(36).substring(2, 7).toUpperCase()
}

const forceSync = () => gameStore.getGameState()

const myProperties = computed(() => {
    return gameStore.board.filter(t => t.ownerId === gameStore.myPlayerId)
})

const selectedProperty = computed(() => {
    return gameStore.board.find(t => t.id === selectedPropertyId.value)
})

const canBuildOn = (tileId: string) => {
    // Monopoly rules: You can build anytime if you own the full set
    const tile = gameStore.board.find(t => t.id === tileId)
    if (!tile || tile.type !== 'property' || !tile.color) return false
    
    const colorGroup = gameStore.board.filter(t => t.color === tile.color)
    const ownsAll = colorGroup.every(t => t.ownerId === gameStore.myPlayerId && !t.isMortgaged)
    if (!ownsAll) return false
    
    const h = tile.houses || 0
    if (h >= 5) return false
    
    const myPlayer = gameStore.players.find(p => p.id === gameStore.myPlayerId)
    if (!myPlayer) return false
    
    const minHouses = Math.min(...colorGroup.map(t => t.houses || 0))
    return h === minHouses && myPlayer.money >= (tile.housePrice || 0)
}

const canSellOn = (tileId: string) => {
    const tile = gameStore.board.find(t => t.id === tileId)
    if (!tile || tile.type !== 'property' || !tile.color) return false
    
    const h = tile.houses || 0
    if (h === 0) return false
    
    const colorGroup = gameStore.board.filter(t => t.color === tile.color)
    const maxHouses = Math.max(...colorGroup.map(t => t.houses || 0))
    return h === maxHouses
}

const canMortgageOn = (tileId: string) => {
    const tile = gameStore.board.find(t => t.id === tileId)
    if (!tile || tile.isMortgaged) return false
    
    // Can only mortgage if NO properties in the color group have houses
    if (tile.color) {
        const colorGroup = gameStore.board.filter(t => t.color === tile.color)
        const hasHouses = colorGroup.some(t => (t.houses || 0) > 0)
        if (hasHouses) return false
    }
    return true
}

// Dice Roll Animation Trigger
const triggerRoll = async () => {
    if (gameStore.isRolling || gameStore.hasRolled) return
    isAnimatingDice.value = true
    
    // The store now handles the generation of numbers immediately
    // but waits 1.2s before moving, allowing our CSS animation to shine.
    gameStore.rollDice()

    setTimeout(() => {
        isAnimatingDice.value = false
    }, 1100)
}

// Step-by-step movement watcher
const playerBusyAnimations = new Set<number>()

watch(() => gameStore.players.map(p => p.position), async (newPos, oldPos) => {
    if (!oldPos) return
    
    for (let i = 0; i < newPos.length; i++) {
        if (newPos[i] !== oldPos[i] && !playerBusyAnimations.has(i)) {
            playerBusyAnimations.add(i)
            isTokenMoving.value = true
            
            const playerIdx = i
            const start = oldPos[i] ?? 0
            const end = newPos[i] ?? 0
            
            // Calculate steps
            let curr = start
            const steps = []
            while (curr !== end) {
                curr = (curr + 1) % 40
                steps.push(curr)
                if (steps.length > 40) break
            }

            const token = document.querySelector(`.token-player-${playerIdx}`)
            
            // Monopoly Rule: If move is > 12 tiles (dice max), it's likely a teleport/jail
            // We teleport directly to avoid walking through Go if not intented.
            if (steps.length > 12) {
                if (token) {
                    await gsap.to(token, { opacity: 0, duration: 0.3 })
                    animatingPositions.value[playerIdx] = end
                    await gsap.to(token, { opacity: 1, duration: 0.3 })
                } else {
                    animatingPositions.value[playerIdx] = end
                }
            } else {
                // Normal walk
                for (const step of steps) {
                    animatingPositions.value[playerIdx] = step
                    if (token) {
                        await gsap.to(token, { scale: 1.4, y: -10, duration: 0.15, ease: "power2.out" })
                        await gsap.to(token, { scale: 1, y: 0, duration: 0.15, ease: "power2.in" })
                    }
                }
            }
            
            isTokenMoving.value = false
            playerBusyAnimations.delete(i)
            
            // Handle landing action if it's my turn
            if (playerIdx === gameStore.currentPlayerIndex && gameStore.isMyTurn) {
                await gameStore.handleTileAction()
                
                // If nothing special to do (no purchase, no card), end turn automatically if needed
                setTimeout(() => {
                    if (gameStore.hasRolled && !gameStore.canBuyCurrentTile && !gameStore.currentCardText && gameStore.auction.status === 'idle' && gameStore.bankAuction.status === 'idle' && !gameStore.debt) {
                        gameStore.nextTurn()
                    }
                }, 3000)
            }
        }
    }
}, { deep: true })

const isInitializing = ref(true)
const listInterval = ref<any>(null)

onMounted(async () => {
    // Attempt to restore session
    await gameStore.restoreSession()
    
    // Sync local refs with store for UI consistency
    if (gameStore.roomId) roomId.value = gameStore.roomId
    const me = gameStore.players.find(p => p.id === gameStore.myPlayerId)
    if (me) playerName.value = me.name

    isInitializing.value = false
    animatingPositions.value = gameStore.players.map(p => p.position)

    // Initial rooms fetch
    gameStore.listRooms()

    // Sync loop: Get state if in room, otherwise fetch rooms list
    listInterval.value = setInterval(() => {
        if (gameStore.roomId) {
            // CRITICAL: Do not poll if something is happening locally that shouldn't be overwritten
            if (!gameStore.isRolling && !isAnimatingDice.value && !gameStore.currentCardText && !isTokenMoving.value && gameStore.auction.status === 'idle') {
                gameStore.getGameState()
            }
        } else {
            gameStore.listRooms()
        }
    }, 2000)
})

onUnmounted(() => {
    if (listInterval.value) clearInterval(listInterval.value)
})

const getTileRent = (tile: any) => {
    if (tile.type === 'railroad') {
        const owner = gameStore.players.find(p => p.id === tile.ownerId)
        if (!owner) return 25
        const count = gameStore.board.filter(t => t.type === 'railroad' && t.ownerId === owner.id).length
        return 25 * Math.pow(2, count - 1)
    }
    if (tile.type === 'utility') return '4x ou 10x Dés'
    return tile.rent ? tile.rent[tile.houses || 0] : 0
}
const getOwnerColor = (tileIdx: number) => {
    const tile = gameStore.board[tileIdx]
    if (!tile || !tile.ownerId) return 'transparent'
    const player = gameStore.players.find(p => p.id === tile.ownerId)
    return player ? player.color : 'transparent'
}

const handleQuit = () => {
    showQuitModal.value = true
}

const getInitials = (name: string) => {
    if (!name) return '??'
    const clean = name.trim().toUpperCase()
    return clean.length >= 2 ? clean.substring(0, 2) : clean + clean
}

const confirmQuit = () => {
    showQuitModal.value = false
    gameStore.quitGame()
}
const getOwnerInitials = (tileIdx: number) => {
    const tile = gameStore.board[tileIdx]
    if (!tile || !tile.ownerId) return ''
    const player = gameStore.players.find(p => p.id === tile.ownerId)
    return player ? getInitials(player.name) : ''
}
</script>

<template>
    <div class="app-container luxe-theme">
        <!-- Loading State -->
        <div v-if="isInitializing" class="initializing-overlay">
            <div class="loader logo-bounce">
                <img src="/images/lemur-madagascar-svgrepo-com.svg" alt="logo" class="lemur-logo" />
            </div>
            <p>Chargement de l'aventure...</p>
        </div>

        <!-- Setup Overlay -->
        <transition name="fade">
            <div v-if="!isInitializing && (!gameStore.gameStarted || !gameStore.isMyPlayerInGame)" class="setup-screen">
                <div class="setup-dialog glass-morphism" :class="{ 'is-in-room': gameStore.roomId }">
                    <div class="setup-brand">
                        <div class="brand-logo-container">
                            <img src="/images/flag-for-madagascar-svgrepo-com.svg" class="flag-square" />
                            <img src="/images/lemur-madagascar-svgrepo-com.svg" alt="logo" class="lemur-logo-setup" />
                        </div>
                        <div class="brand-text">
                            <h1>MADAGASCAR</h1>
                            <span class="brand-sub">ARIARY LUXE EDITION</span>
                        </div>
                    </div>
                    
                    <div class="setup-body">
                        <!-- Left Panel: Form & Settings -->
                        <div class="setup-panel-left">
                            <div v-if="!authStore.user && !isGuestMode" class="auth-box">
                                <div class="auth-tabs">
                                    <button :class="{ active: !isRegistering }" @click="isRegistering = false">CONNEXION</button>
                                    <button :class="{ active: isRegistering }" @click="isRegistering = true">INSCRIPTION</button>
                                </div>
                                
                                <div class="auth-form">
                                    <div v-if="isRegistering" class="form-group">
                                        <label>NOM D'AVENTURIER</label>
                                        <input v-model="playerName" placeholder="Alex, Marty..." />
                                    </div>
                                    <div class="form-group">
                                        <label>EMAIL</label>
                                        <input v-model="email" type="email" placeholder="votre@email.com" />
                                    </div>
                                    <div class="form-group">
                                        <label>MOT DE PASSE</label>
                                        <input v-model="password" type="password" placeholder="••••••••" />
                                    </div>
                                    <div v-if="authError" class="auth-error">{{ authError }}</div>
                                    <button class="btn-primary create" @click="handleAuth">
                                        {{ isRegistering ? "CRÉER MON COMPTE" : "SE CONNECTER" }}
                                    </button>
                                    <div class="auth-divider"><span>OU</span></div>
                                    <button class="btn-guest-mode" @click="isGuestMode = true">CONTINUER EN INVITÉ</button>
                                </div>
                            </div>

                            <div v-else class="setup-main-controls">
                                <!-- User Header (Only if logged in) -->
                                <div v-if="authStore.user" class="user-profile-mini">
                                    <div class="user-avatar">{{ authStore.user.name.charAt(0).toUpperCase() }}</div>
                                    <div class="user-info">
                                        <div class="user-name">{{ authStore.user.name }}</div>
                                        <div class="user-email">{{ authStore.user.email }}</div>
                                    </div>
                                    <button class="btn-logout" @click="authStore.logout()" title="Déconnexion">
                                        <Icon name="fluent:logout-24-filled" />
                                    </button>
                                </div>

                                <!-- Guest Return to Login -->
                                <button v-if="isGuestMode && !authStore.user && !gameStore.roomId" class="btn-back-to-auth" @click="isGuestMode = false">
                                    <Icon name="fluent:chevron-left-24-regular" /> Retour à la connexion
                                </button>

                                <!-- Token Selection (Visible for both) -->
                                <div v-if="!gameStore.roomId" class="token-selector-container">
                                    <div class="form-group token-selector">
                                        <div class="token-selector-header">
                                            <label>CHOISISSEZ VOTRE PION</label>
                                            <div class="selected-token-display">
                                                <span>{{ selectedTokenName }}</span>
                                            </div>
                                        </div>
                                        <div class="token-grid">
                                            <button v-for="t in availableTokens" :key="t.id" 
                                                    class="token-option" :class="{ active: selectedToken === t.id }"
                                                    @click="selectedToken = t.id">
                                                <div class="token-preview">
                                                    <img :src="t.icon" :alt="t.name" />
                                                </div>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <!-- Inputs (Visible if logged in OR in guest mode) -->
                                <div v-if="!gameStore.roomId" class="setup-inputs">
                                    <div v-if="!authStore.user" class="form-group">
                                        <label>VOTRE NOM</label>
                                        <input v-model="playerName" placeholder="Alex le lion..." maxlength="12" />
                                    </div>
                                    <div class="form-group">
                                        <label>ID DE LA SALLE</label>
                                        <div class="input-with-action">
                                            <input v-model="roomId" placeholder="EX: MADA-1" />
                                            <button class="btn-mini-action" @click="generateRoomId" title="Générer un ID">
                                                <Icon name="fluent-emoji:game-die" />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div v-if="!gameStore.roomId" class="setup-actions">
                                    <button class="btn-primary create" @click="createRoom" :disabled="!roomId || !playerName">CRÉER</button>
                                    <button class="btn-primary join" @click="joinRoom" :disabled="!roomId || !playerName">REJOINDRE</button>
                                </div>
                            </div>

                            <!-- Host Settings for Victory Condition -->
                            <div v-if="gameStore.roomId && !gameStore.isWaitingForApproval" class="room-settings-panel">
                                <div class="waiting-divider"><span>PARAMÈTRES</span></div>
                                
                                <div v-if="gameStore.isHost" class="host-settings-luxe">
                                    <div class="setting-item">
                                        <label>🎯 OBJECTIF</label>
                                        <select v-model="gameStore.victoryAmount" @change="gameStore.syncGameState" class="luxe-select">
                                            <option v-for="opt in victoryOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
                                        </select>
                                    </div>
                                    <div class="setting-item">
                                        <label>🤝 ÉCHANGES</label>
                                        <select v-model="gameStore.tradeMode" @change="gameStore.syncGameState" class="luxe-select">
                                            <option v-for="opt in tradeOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
                                        </select>
                                    </div>
                                </div>
                                <div v-else class="guest-info-box">
                                    <div class="info-row">
                                        <span>Objectif:</span>
                                        <strong>{{ victoryOptions.find(o => o.value === gameStore.victoryAmount)?.label }}</strong>
                                    </div>
                                    <div class="info-row">
                                        <span>Échanges:</span>
                                        <strong>{{ tradeOptions.find(o => o.value === gameStore.tradeMode)?.label }}</strong>
                                    </div>
                                </div>

                                <button v-if="gameStore.players.length >= 2 && gameStore.isHost" class="btn-start pulse" @click="gameStore.gameStarted = true; gameStore.syncGameState()">
                                    DÉMARRER LA PARTIE 🚀
                                </button>
                                <div v-else-if="!gameStore.isHost" class="guest-ready-info">
                                    Attente du lancement par l'hôte...
                                </div>
                                <button class="btn-cancel-session" @click="gameStore.quitGame()">QUITTER LA SALLE</button>
                                <button v-if="gameStore.isHost" class="btn-delete-room" @click="gameStore.deleteRoom()">SUPPRIMER LA SALLE</button>
                            </div>
                        </div>

                        <!-- Right Panel: Players & Lists -->
                        <div class="setup-panel-right">
                            <!-- Active Rooms List -->
                            <div v-if="gameStore.activeRooms.length > 0 && !gameStore.roomId" class="active-rooms-list">
                                <div class="rooms-header">SALLES ACTIVES</div>
                                <div class="rooms-scroll custom-scroll">
                                    <div v-for="room in gameStore.activeRooms" :key="room.id" 
                                         class="room-item" @click="roomId = room.id; joinRoom()">
                                        <div class="room-id">#{{ room.id }}</div>
                                        <div class="room-players">
                                            <Icon name="fluent-emoji:busts-in-silhouette" class="user-icon" /> 
                                            {{ room.playerCount }}/8
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div v-if="gameStore.roomId" class="room-waiting">
                                <!-- Waiting for Guest -->
                                <div v-if="gameStore.isWaitingForApproval" class="guest-waiting-state">
                                    <div class="waiting-spinner"></div>
                                    <h3>DEMANDE EN COURS...</h3>
                                    <p>L'hôte doit vous autoriser à rejoindre la salle <strong>#{{ gameStore.roomId }}</strong>.</p>
                                </div>

                                <!-- Players List -->
                                <div v-else>
                                    <div class="waiting-divider"><span>JOUEURS ({{ gameStore.players.length }}/8)</span></div>
                                    
                                    <!-- Pending Requests Area -->
                                    <div v-if="gameStore.isHost && gameStore.pendingPlayers.length > 0" class="host-requests-box">
                                        <label>DEMANDES EN ATTENTE</label>
                                        <div class="requests-list">
                                            <div v-for="p in gameStore.pendingPlayers" :key="p.id" class="request-item">
                                                <span class="req-name">{{ p.name }}</span>
                                                <div class="req-btns">
                                                    <button class="btn-approve" @click="gameStore.approvePlayer(p.id)"><Icon name="fluent-emoji:check-mark-button" /></button>
                                                    <button class="btn-reject" @click="gameStore.rejectPlayer(p.id)"><Icon name="fluent-emoji:cross-mark-button" /></button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="lobby-players-grid">
                                        <div v-for="p in gameStore.players" :key="p.id" 
                                             class="lobby-player-card" 
                                             :style="{ '--p-color': p.color }">
                                            <div class="p-card-avatar-large" :style="{ background: p.color }">
                                                {{ getInitials(p.name) }}
                                                <div v-if="p.id === gameStore.hostId" class="host-badge" title="Hôte">
                                                    <Icon name="fluent-emoji:crown" />
                                                </div>
                                            </div>
                                            <div class="p-card-info">
                                                <span class="p-card-name">{{ p.name }}</span>
                                                <span class="p-card-status">PRÊT</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </transition>

            <!-- Main Game UI -->
            <div v-if="gameStore.gameStarted && gameStore.isMyPlayerInGame" class="game-interface-new">
            
            <transition name="nav-slide">
                <div v-if="isMobileMenuOpen" class="mobile-nav-overlay" @click.self="isMobileMenuOpen = false">
                    <div class="mobile-nav-panel animate-pop-in">
                        <div class="nav-content">
                            <div class="nav-header">
                                <div class="nav-game-logo">
                                    <img src="/images/lemur-madagascar-svgrepo-com.svg" class="nav-logo-img" />
                                </div>
                                <div class="nav-title-text">
                                    <h3>OPTIONS DU JEU</h3>
                                    <small>SALLE : {{ gameStore.roomId }}</small>
                                </div>
                            </div>
                            
                            <div class="nav-actions">
                                <button class="nav-item quit" @click="gameStore.quitGame(); isMobileMenuOpen = false">
                                    <Icon name="fluent-emoji:door" class="n-icon" />
                                    <div class="n-text">
                                        <strong>QUITTER LA PARTIE</strong>
                                        <small>Votre progression sera perdue</small>
                                    </div>
                                    <span class="n-arrow">➜</span>
                                </button>
                                
                                <button class="nav-item close" @click="isMobileMenuOpen = false">
                                    <span class="n-icon">🎮</span>
                                    <div class="n-text">
                                        <strong>RETOUR AU JEU</strong>
                                        <small>Continuer de jouer</small>
                                    </div>
                                    <span class="n-arrow">➜</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </transition>
            
            <!-- Left Panel: Players & Stats -->
            <aside class="side-panel-new glass-morphism">
                <div class="status-header" :class="{ 'my-turn': gameStore.isMyTurn }">
                    <div class="header-logo-box">
                        <img src="/images/lemur-madagascar-svgrepo-com.svg" class="header-lemur" />
                    </div>
                    
                    <div class="header-info-box">
                        <div class="turn-indicator">
                            {{ gameStore.isMyTurn ? 'À VOUS !' : 'ATTENTE...' }}
                        </div>
                        <div class="current-p-name">
                            <img src="/images/flag-for-flag-madagascar-svgrepo-com.svg" class="header-flag" />
                            {{ gameStore.currentPlayer.name }}
                        </div>
                    </div>

                    <div class="header-room-box">
                        <small>SALLE</small>
                        <span class="room-code">#{{ gameStore.roomId }}</span>
                    </div>

                    <div class="header-room-box objective-box">
                        <small>OBJECTIF</small>
                        <span class="room-code goal-val">{{ gameStore.victoryAmount > 0 ? `${gameStore.victoryAmount} Ar` : 'SURVIE' }}</span>
                    </div>

                    <!-- Burger Button integrated in Header -->
                    <div class="header-burger-box">
                        <button class="burger-btn-lux" :class="{ 'is-active': isMobileMenuOpen }" @click="isMobileMenuOpen = !isMobileMenuOpen">
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>
                    </div>
                </div>

                <div class="players-vertical-list">
                    <div v-for="(p, idx) in gameStore.players" :key="p.id" 
                         class="player-card-luxe" :class="{ active: idx === gameStore.currentPlayerIndex }">
                        <div class="p-card-avatar" :style="{ background: p.color }">{{ getInitials(p.name) }}</div>
                        <div class="p-card-info">
                            <div class="p-card-top">
                                <span class="name">{{ p.name }}</span>
                                <span v-if="p.isInJail" class="jail-tag">
                                    <Icon name="fluent-emoji:locked" />
                                </span>
                                <span v-if="p.jailCards > 0" class="jail-card-badge" :title="`${p.jailCards} carte(s) de sortie de prison`">
                                    🎫 {{ p.jailCards }}
                                </span>
                            </div>
                            <div class="p-card-money">{{ p.money }} <small>Ar</small></div>
                        </div>
                    </div>
                </div>

                <button class="btn-toggle-info-mobile" @click="sidePanelExpanded = !sidePanelExpanded">
                    {{ sidePanelExpanded ? 'RÉDUIRE' : 'VOIR PLUS' }}
                </button>

                <!-- Sidebar Action Logs -->
                <div class="sidebar-logs-container custom-scroll" :class="{ 'mobile-hidden': !sidePanelExpanded }">
                    <div class="log-heading">ACTIVITÉ</div>
                    <div class="logs-wrapper">
                        <transition-group name="log-item">
                            <div v-for="(log, idx) in gameStore.logs" :key="log" 
                                 class="sidebar-log-entry" :class="[
                                     idx === 0 ? 'newest' : '',
                                     log.includes('achète') ? 'log-buy' : '',
                                     log.includes('verse') ? 'log-rent' : '',
                                     log.includes('prison') ? 'log-jail' : '',
                                     log.includes('faillite') ? 'log-bankrupt' : '',
                                     log.includes('DÉPART') ? 'log-go' : '',
                                     log.includes('construit') ? 'log-build' : '',
                                     log.includes('Tour de') ? 'log-turn' : '',
                                     log.includes('DOUBLE') ? 'log-double' : '',
                                     log.includes('enchèr') || log.includes('DEAL') || log.includes('ACHAT') ? 'log-trade' : '',
                                     log.includes('hypothéqué') || log.includes('racheté') ? 'log-mortgage' : '',
                                     log.includes('dette') || log.includes('doit') ? 'log-debt' : ''
                                 ]">
                                <span class="log-time">{{ log.substring(0, 5) }}</span>
                                <span class="log-msg">{{ log.substring(8) }}</span>
                            </div>
                        </transition-group>
                    </div>
                </div>

                <!-- Quick Property List -->
                <div class="quick-props">
                    <div class="props-grid custom-scroll">
                        <div v-for="prop in myProperties" :key="prop.id" 
                             class="prop-mini-tile" 
                             :style="{ borderColor: prop.color || '#94a3b8' }"
                             :class="{ 'is-mortgaged': prop.isMortgaged }"
                             @click="selectedPropertyId = prop.id">
                             <div class="mini-deed-color" :style="{ background: prop.color || '#334155' }"></div>
                             <div class="mini-deed-name" :class="prop.name.includes(' ') ? 'multi-word' : 'single-word'">{{ prop.name }}</div>
                             <div class="mini-deed-mobile-initials">{{ getInitials(prop.name) }}</div>
                             <div v-if="(prop.houses ?? 0) > 0" class="mini-h-count">{{ prop.houses === 5 ? 'H' : prop.houses }}</div>
                        </div>
                    </div>
                </div>

                <button class="btn-quit-game" :class="{ 'mobile-hidden': !sidePanelExpanded }" @click="handleQuit">
                    QUITTER LA PARTIE
                </button>
            </aside>

            <!-- Main Content: Board + Actions Dashboard -->
            <div class="game-main-content">
                <!-- Top: Board Viewport -->
                <main class="board-viewport">
                    <div class="board-2d-container">
                        <div class="board-2d">
                            <!-- Tiles -->
                            <div v-for="(tile, index) in gameStore.board" :key="tile.id" 
                                 class="tile-2d" 
                                 :class="[
                                     `t-${index}`, 
                                     tile.type, 
                                     { mortgaged: tile.isMortgaged },
                                     { 'tile-bottom': index >= 0 && index <= 10 },
                                     { 'tile-left': index >= 11 && index <= 19 },
                                     { 'tile-top': index >= 20 && index <= 30 },
                                     { 'tile-right': index >= 31 && index <= 39 }
                                 ]"
                                 @click="selectedPropertyId = tile.id">
                                
                                <!-- Color Strip for Properties -->
                                <div v-if="tile.color" class="tile-2d-color" :style="{ background: tile.color }">
                                    <div class="house-container" v-if="(tile.houses ?? 0) > 0 && (tile.houses ?? 0) < 5">
                                        <Icon v-for="n in tile.houses" :key="n" name="fluent-emoji:house-with-garden" class="mini-house" />
                                    </div>
                                    <div class="hotel-indicator" v-if="tile.houses === 5">
                                        <Icon name="fluent-emoji:office-building" />
                                    </div>
                                </div>

                                <!-- Tile Icon for Special Tiles -->
                                <div v-if="tile.type !== 'property'" class="tile-special-icon">
                                    <Icon v-if="tile.type === 'go'" name="fluent-emoji:triangular-flag" />
                                    <Icon v-if="tile.type === 'chance'" name="fluent-emoji:red-question-mark" />
                                    <Icon v-if="tile.type === 'chest'" name="fluent-emoji:card-file-box" />
                                    <Icon v-if="tile.type === 'jail'" name="fluent-emoji:police-car-light" />
                                    <Icon v-if="tile.type === 'auction'" name="fluent-emoji:handshake" />
                                    <Icon v-if="tile.type === 'go-to-jail'" name="fluent-emoji:police-car-light" />
                                    <Icon v-if="tile.type === 'railroad'" name="fluent-emoji:train" />
                                    <div v-if="tile.type === 'utility'" class="utility-container">
                                        <img src="/images/jirama-logo.svg" class="utility-logo" />
                                    </div>
                                    <Icon v-if="tile.type === 'tax'" name="fluent-emoji:dollar-banknote" />
                                </div>

                                <div class="tile-2d-content">
                                    <span class="t-name" :class="tile.name.includes(' ') ? 'multi-word' : 'single-word'">{{ tile.name }}</span>
                                    <span v-if="tile.price && !tile.ownerId" class="t-price">{{ tile.price }} Ar</span>
                                    
                                    <!-- Quick Upgrade Button -->
                                    <button v-if="gameStore.isMyTurn && tile.ownerId === gameStore.myPlayerId && canBuildOn(tile.id)" 
                                            class="quick-upgrade-btn" 
                                            @click.stop="gameStore.buildHouse(tile.id)">
                                        <Icon name="fluent-emoji:arrow-up" />
                                    </button>
                                </div>

                                <!-- Player Tokens on Tile -->
                                <div class="t-tokens">
                                    <div v-for="(p, pIdx) in gameStore.players" :key="p.id">
                                        <div v-if="animatingPositions[pIdx] === index" 
                                             class="token-2d" :class="[`token-player-${pIdx}`]" :style="{ borderColor: p.color }">
                                            <img :src="`/images/tokens/${p.token || 'lemur'}.svg`" class="token-img" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Center Area -->
                            <div class="board-center">
                                <!-- Ownership Frame (New indicators outside tiles) -->
                                <div class="ownership-frame">
                                    <div class="frame-edge edge-bottom">
                                        <div v-for="i in [9,8,7,6,5,4,3,2,1]" :key="i" class="f-seg" :class="{ 'is-owned': gameStore.board[i]?.ownerId }" :style="{ background: getOwnerColor(i) }">
                                            <span class="f-initials">{{ getOwnerInitials(i) }}</span>
                                        </div>
                                    </div>
                                    <div class="frame-edge edge-left">
                                        <div v-for="i in [19,18,17,16,15,14,13,12,11]" :key="i" class="f-seg" :class="{ 'is-owned': gameStore.board[i]?.ownerId }" :style="{ background: getOwnerColor(i) }">
                                            <span class="f-initials">{{ getOwnerInitials(i) }}</span>
                                        </div>
                                    </div>
                                    <div class="frame-edge edge-top">
                                        <div v-for="i in [21,22,23,24,25,26,27,28,29]" :key="i" class="f-seg" :class="{ 'is-owned': gameStore.board[i]?.ownerId }" :style="{ background: getOwnerColor(i) }">
                                            <span class="f-initials">{{ getOwnerInitials(i) }}</span>
                                        </div>
                                    </div>
                                    <div class="frame-edge edge-right">
                                        <div v-for="i in [31,32,33,34,35,36,37,38,39]" :key="i" class="f-seg" :class="{ 'is-owned': gameStore.board[i]?.ownerId }" :style="{ background: getOwnerColor(i) }">
                                            <span class="f-initials">{{ getOwnerInitials(i) }}</span>
                                        </div>
                                    </div>
                                </div>

                                <div class="center-island-container">
                                    <img src="/images/mg.svg" class="madagascar-map-img" />
                                </div>
                                
                                <!-- Central Event Notification Overlay -->
                                <transition name="event-pop">
                                        <div v-if="centerEvent" class="center-event-node" :class="centerEvent.type">
                                            <div class="event-glow"></div>
                                            <div class="event-capsule">
                                                <span class="e-icon">
                                                    <Icon v-if="centerEvent.icon.includes(':')" :name="centerEvent.icon" />
                                                    <template v-else>{{ centerEvent.icon }}</template>
                                                </span>
                                                <div class="e-stack">
                                                    <span class="e-text">{{ centerEvent.text }}</span>
                                                    <span v-if="centerEvent.subText" class="e-subtext">{{ centerEvent.subText }}</span>
                                                </div>
                                            </div>
                                        </div>
                                </transition>

                                <div class="center-inner">
                                    <!-- Premium 3D Dice (Moved Higher) -->
                                    <div class="dice-physics-container" :class="{ 'is-throwing': isAnimatingDice }">
                                        <div v-for="(val, dIdx) in gameStore.lastDiceRoll" :key="dIdx" 
                                             class="die-cube" :class="[`face-${val}`, { rolling: isAnimatingDice }]">
                                            <div class="cube-face front"><div class="pips"><span v-for="n in 1" :key="n" class="pip"></span></div></div>
                                            <div class="cube-face back"><div class="pips"><span v-for="n in 6" :key="n" class="pip"></span></div></div>
                                            <div class="cube-face right"><div class="pips"><span v-for="n in 3" :key="n" class="pip"></span></div></div>
                                            <div class="cube-face left"><div class="pips"><span v-for="n in 4" :key="n" class="pip"></span></div></div>
                                            <div class="cube-face top"><div class="pips"><span v-for="n in 5" :key="n" class="pip"></span></div></div>
                                            <div class="cube-face bottom"><div class="pips"><span v-for="n in 2" :key="n" class="pip"></span></div></div>
                                        </div>
                                    </div>

                                    <div class="center-brand-logo">
                                        <img src="/images/flag-for-madagascar-svgrepo-com.svg" class="flag-inline-logo" />
                                        MADAGASCAR
                                    </div>
                                    <div class="center-edition-tag">BANKROLL LUXE</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                <!-- Bottom: Actions Dashboard (Persistent at the bottom) -->
                <transition name="dashboard-slide">
                    <div v-if="gameStore.roomId && !gameStore.currentCardText && !showCardModal && !isTokenMoving" class="dashboard-panel-new">
                        <div v-if="gameStore.isMyTurn" class="dashboard-content-new animate-pop-in">
                            <div class="dash-left">
                                <template v-if="!gameStore.hasRolled">
                                    <div v-if="gameStore.currentPlayer.isInJail" class="jail-controls">
                                        <div class="jail-status">En prison (Essai {{ gameStore.currentPlayer.jailTurns + 1 }}/3)</div>
                                        <div class="buy-actions-group">
                                            <button class="btn-dashboard-mini roll" :disabled="gameStore.isRolling || isAnimatingDice" @click="triggerRoll">
                                                <Icon name="fluent-emoji:game-die" class="icon" /> TENTER UN DOUBLE
                                            </button>
                                            <button class="btn-dashboard-mini pay" @click="gameStore.payJailFine()" :disabled="gameStore.currentPlayer.money < 50">
                                                <Icon name="fluent-emoji:money-bag" class="icon" /> PAYER 50 Ar
                                            </button>
                                            <button v-if="gameStore.currentPlayer.jailCards > 0" class="btn-dashboard-mini card-jail" @click="gameStore.useJailCard()">
                                                <Icon name="fluent-emoji:triangular-flag" class="icon" /> UTILISER CARTE ({{ gameStore.currentPlayer.jailCards }})
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <button v-else 
                                            class="btn-dashboard-mini roll" 
                                            :disabled="gameStore.isRolling || isAnimatingDice" 
                                            @click="triggerRoll">
                                        <Icon name="fluent-emoji:game-die" class="icon" /> LANCER
                                    </button>

                                    <button v-if="gameStore.tradeMode === 'always' && !gameStore.hasRolled && gameStore.auction.status === 'idle' && !isTokenMoving" 
                                            class="btn-dashboard-mini roll trade-btn" 
                                            @click="gameStore.initiateTrade()">
                                        <Icon name="fluent-emoji:handshake" class="icon" /> ÉCHANGE
                                    </button>
                                </template>
                                
                                <div v-if="gameStore.canBuyCurrentTile && gameStore.currentTile" class="buy-controls">
                                    <div class="buy-text mobile-hide">
                                        <small>ACHETER ?</small>
                                        <h3>{{ gameStore.currentTile?.name }}</h3>
                                    </div>
                                    <div class="buy-actions-group">
                                        <button class="btn-dashboard-mini buy" @click="gameStore.buyProperty" :disabled="gameStore.currentPlayer.money < (gameStore.currentTile?.price ?? 0)">
                                            <Icon name="fluent-emoji:shopping-cart" class="icon" /> {{ gameStore.currentTile?.price }} Ar
                                        </button>
                                        <button class="btn-dashboard-mini skip" @click="gameStore.skipProperty()">
                                            NON MERCI ⚖️
                                        </button>
                                    </div>
                                </div>

                                <div v-if="gameStore.hasRolled && !gameStore.canBuyCurrentTile" class="buy-actions-group">
                                    <button class="btn-dashboard-mini next" 
                                            @click="gameStore.nextTurn">
                                        SUIVANT <Icon name="fluent-emoji:right-arrow" class="icon" />
                                    </button>
                                </div>
                            </div>

                            <div class="dash-right mobile-room-hide">
                                <div class="mini-stats">
                                    <span class="m-label">ROOM</span>
                                    <span class="m-val">{{ gameStore.roomId }}</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Waiting State -->
                        <div v-else class="dashboard-waiting-new">
                            <div class="wait-p-info">
                                <div class="wait-dot"></div>
                                💸 EN ATTENTE DE <strong>{{ gameStore.currentPlayer.name }}</strong>...
                            </div>
                        </div>
                    </div>
                </transition>
            </div>
     <!-- Card Modal (Title Deed) -->
            <transition name="pop">
                <div v-if="selectedPropertyId" class="modal-overlay" @click.self="selectedPropertyId = null">
                    <div class="title-deed-card" v-if="selectedProperty">
                        <div class="deed-header" :style="{ background: selectedProperty.color || '#334155' }">
                            <small>{{ selectedProperty.type === 'railroad' ? 'CHEMIN DE FER' : (selectedProperty.type === 'utility' ? 'SERVICE PUBLIC' : 'TITRE DE PROPRIÉTÉ') }}</small>
                            <h2>{{ selectedProperty.name }}</h2>
                        </div>
                        <div class="deed-content custom-scroll">
                            <!-- Rent Schedules based on type -->
                            <div v-if="selectedProperty.type === 'property' && selectedProperty.rent" class="rent-schedule">
                                <div class="rent-line main">
                                    <span>LOYER SEUL</span>
                                    <span>{{ selectedProperty.rent[0] }} Ar</span>
                                </div>
                                <div class="rent-list">
                                    <div class="rent-line"><span>Avec 1 Maison</span> <span>{{ selectedProperty.rent[1] }} Ar</span></div>
                                    <div class="rent-line"><span>Avec 2 Maisons</span> <span>{{ selectedProperty.rent[2] }} Ar</span></div>
                                    <div class="rent-line"><span>Avec 3 Maisons</span> <span>{{ selectedProperty.rent[3] }} Ar</span></div>
                                    <div class="rent-line"><span>Avec 4 Maisons</span> <span>{{ selectedProperty.rent[4] }} Ar</span></div>
                                </div>
                                <div class="rent-line hotel">
                                    <span>AVEC HÔTEL</span>
                                    <span>{{ selectedProperty.rent[5] }} Ar</span>
                                </div>
                            </div>

                            <div v-else-if="selectedProperty.type === 'railroad'" class="rent-schedule">
                                <div class="rent-list railroads">
                                    <div class="rent-line"><span>1 Gare possédée</span> <span>25 Ar</span></div>
                                    <div class="rent-line"><span>2 Gares possédées</span> <span>50 Ar</span></div>
                                    <div class="rent-line"><span>3 Gares possédées</span> <span>100 Ar</span></div>
                                    <div class="rent-line"><span>4 Gares possédées</span> <span>200 Ar</span></div>
                                </div>
                                <p class="deed-info-text">Si un joueur possède plusieurs gares, le loyer double à chaque gare supplémentaire.</p>
                            </div>

                            <div v-else-if="selectedProperty.type === 'utility'" class="rent-schedule utils">
                                <div class="rent-list">
                                    <div class="rent-line"><span>1 Service Public</span> <span>4x les dés</span></div>
                                    <div class="rent-line"><span>2 Services Publics</span> <span>10x les dés</span></div>
                                </div>
                                <p class="deed-info-text">Le loyer est calculé en multipliant le résultat des dés par le coefficient correspondant.</p>
                            </div>

                            <div v-else class="special-deed">
                                <p>{{ selectedProperty.description || 'Case spéciale du plateau.' }}</p>
                            </div>
                            
                            <div class="deed-footer-stats">
                                <div class="stat-row" v-if="selectedProperty.housePrice">
                                    <span>Prix Maison/Hôtel</span>
                                    <span>{{ selectedProperty.housePrice }} Ar</span>
                                </div>
                                <div class="stat-row" v-if="selectedProperty.mortgageValue">
                                    <span>Valeur Hypothécaire</span>
                                    <span>{{ selectedProperty.mortgageValue }} Ar</span>
                                </div>
                            </div>

                            <div v-if="selectedProperty.ownerId === gameStore.myPlayerId" class="deed-actions">
                                <button v-if="canBuildOn(selectedProperty.id)" @click="gameStore.buildHouse(selectedProperty.id)" class="btn-manage build">CONSTRUIRE (-{{ selectedProperty.housePrice }} Ar)</button>
                                <button v-if="canSellOn(selectedProperty.id)" @click="gameStore.sellHouse(selectedProperty.id)" class="btn-manage mort">VENDRE (+{{ (selectedProperty.housePrice || 0) / 2 }} Ar)</button>
                                <button v-if="canMortgageOn(selectedProperty.id)" @click="gameStore.mortgageProperty(selectedProperty.id)" class="btn-manage mort">HYPOTHÉQUER (+{{ selectedProperty.mortgageValue }} Ar)</button>
                                <button v-if="selectedProperty.isMortgaged" @click="gameStore.unmortgageProperty(selectedProperty.id)" class="btn-manage unmort">RACHETER</button>
                            </div>
                        </div>
                        <button class="btn-close-deed" @click="selectedPropertyId = null">FERMER</button>
                    </div>
                </div>
            </transition>

            <!-- Quit Confirmation Modal -->
            <transition name="pop">
                <div v-if="showQuitModal" class="modal-overlay" @click.self="showQuitModal = false">
                    <div class="quit-modal-card animate-pop-in">
                        <div class="quit-header">
                            <Icon name="fluent-emoji:door" class="quit-icon" />
                            <h2>Quitter la partie ?</h2>
                            <p>Toutes vos possessions reviendront à la banque d'Antananarivo.</p>
                        </div>
                        <div class="quit-actions">
                            <button class="btn-quit-confirm" @click="confirmQuit">OUI, QUITTER</button>
                            <button class="btn-quit-cancel" @click="showQuitModal = false">RESTER</button>
                        </div>
                    </div>
                </div>
            </transition>

            <!-- Victory Modal -->
            <transition name="pop">
                <div v-if="showVictoryModal && gameStore.winner" class="modal-overlay victory-overlay" @click.self="showVictoryModal = false">
                        <div class="victory-card animate-pop-in">
                        <div class="victory-confetti">
                            <Icon name="fluent-emoji:party-popper" />
                        </div>
                        <div class="victory-header">
                            <div class="winner-avatar" :style="{ background: gameStore.winner.color }">
                                {{ getInitials(gameStore.winner.name) }}
                            </div>
                            <h2>FÉLICITATIONS !</h2>
                            <h1 class="winner-name">{{ gameStore.winner.name }}</h1>
                            <p class="victory-reason">
                                {{ gameStore.victoryAmount > 0 
                                   ? `A atteint l'objectif de ${gameStore.victoryAmount} Ar !` 
                                   : 'Dernier survivant de Madagascar !' }}
                            </p>
                        </div>
                        
                        <div class="victory-stats">
                            <div class="v-stat">
                                <label>FORTUNE</label>
                                <span>{{ gameStore.winner.money }} Ar</span>
                            </div>
                            <div class="v-stat">
                                <label>BIENS</label>
                                <span>{{ gameStore.winner.properties.length }}</span>
                            </div>
                        </div>

                        <div class="victory-actions">
                            <button class="btn-victory-exit" @click="gameStore.quitGame()">RETOUR AU MENU</button>
                        </div>
                    </div>
                </div>
            </transition>

            <!-- Auction / Trade Modal -->
            <transition name="slideright">
                <div v-if="gameStore.auction.status !== 'idle' && !isTokenMoving" class="auction-overlay" @click.self="gameStore.cancelAuction()">
                    <div class="auction-modal">
                        <div class="auction-header">
                            <Icon name="fluent-emoji:handshake" class="a-icon" />
                            <h2>MARCHÉ AUX ENCHÈRES</h2>
                            <p v-if="gameStore.auction.status === 'offering'">Choisissez la propriété que vous souhaitez échanger.</p>
                            <p v-else-if="gameStore.auction.status === 'bidding'">Dépôt des offres en cours...</p>
                        </div>

                        <!-- Phase 1: Initiator chooses property -->
                        <div v-if="gameStore.auction.status === 'offering' && gameStore.auction.initiatorId === gameStore.myPlayerId" class="auction-body">
                            <div class="props-selection-grid">
                                <div v-for="prop in myProperties" :key="prop.id" 
                                     class="prop-bid-card" @click="gameStore.startAuction(prop.id)">
                                    <div class="p-color" :style="{ background: prop.color || '#334155' }"></div>
                                    <div class="p-name">{{ prop.name }}</div>
                                </div>
                            </div>
                            <button class="btn-cancel-auction" @click="gameStore.cancelAuction">ANNULER</button>
                        </div>
                        
                        <!-- Phase 2: Others bid -->
                        <div v-else-if="gameStore.auction.status === 'bidding'" class="auction-body">
                            <div class="auction-active-info">
                                <div class="offered-prop">
                                    <small>VOUS ÉCHANGEZ :</small>
                                    <div class="p-card-mini">
                                        <div class="p-color" :style="{ background: gameStore.board.find(t => t.id === gameStore.auction.offeredPropertyId)?.color }"></div>
                                        <span>{{ gameStore.board.find(t => t.id === gameStore.auction.offeredPropertyId)?.name }}</span>
                                    </div>
                                </div>
                            </div>

                            <!-- If I am the initiator: wait for offers -->
                            <div v-if="gameStore.auction.initiatorId === gameStore.myPlayerId" class="offers-list">
                                <h3>OFFRES REÇUES :</h3>
                                <div v-for="offer in gameStore.auction.offers" :key="offer.playerId" class="offer-row complex-offer">
                                    <div class="offerer-name">{{ gameStore.players.find(p => p.id === offer.playerId)?.name }}</div>
                                    <div class="offered-items">
                                        <div v-if="offer.propertyId" class="o-prop">
                                            <Icon name="fluent-emoji:house" /> {{ gameStore.board.find(t => t.id === offer.propertyId)?.name }}
                                        </div>
                                        <div v-if="offer.money > 0" class="o-money">
                                            <Icon name="fluent-emoji:money-bag" /> +{{ offer.money }} Ar
                                        </div>
                                    </div>
                                    <button class="btn-accept-offer" @click="gameStore.acceptTrade(offer)">ACCEPTER</button>
                                </div>
                                <div v-if="gameStore.auction.offers.length === 0" class="no-offers">Aucune offre pour le moment...</div>
                                <button class="btn-cancel-auction" @click="gameStore.cancelAuction">ANNULER LA VENTE</button>
                            </div>

                            <!-- If I am an observer: make an offer -->
                            <div v-else class="make-offer-section">
                                <p>Que proposez-vous en échange ?</p>
                                
                                <div class="complex-trade-builder">
                                    <div class="trade-props-scroll">
                                        <div class="props-selection-grid">
                                            <div class="prop-bid-card none-card"
                                                 :class="{ selected: selectedTradePropertyId === null }"
                                                 @click="selectedTradePropertyId = null">
                                                <div class="p-color" style="background: transparent; border: 1px dashed rgba(255,255,255,0.3)"></div>
                                                <div class="p-name">Rien / Cash Uniquement</div>
                                            </div>
                                            <div v-for="prop in myProperties" :key="prop.id" 
                                                 class="prop-bid-card" 
                                                 :class="{ selected: selectedTradePropertyId === prop.id }"
                                                 @click="selectedTradePropertyId = prop.id">
                                                <div class="p-color" :style="{ background: prop.color || '#334155' }"></div>
                                                <div class="p-name">{{ prop.name }}</div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div class="trade-money-input">
                                        <label>+ Ajouter de l'argent ? (Max: {{ gameStore.currentPlayer.money }} Ar)</label>
                                        <div class="money-stepper">
                                            <button @click="tradeMoneyOffer = Math.max(0, tradeMoneyOffer - 50)">-50</button>
                                            <input type="number" v-model="tradeMoneyOffer" min="0" :max="gameStore.currentPlayer.money" />
                                            <button @click="tradeMoneyOffer = Math.min(gameStore.currentPlayer.money, tradeMoneyOffer + 50)">+50</button>
                                        </div>
                                    </div>
                                    
                                    <button class="btn-submit-offer" 
                                            :disabled="selectedTradePropertyId === null && tradeMoneyOffer <= 0"
                                            @click="gameStore.proposeTrade(selectedTradePropertyId, tradeMoneyOffer)">
                                        ENVOYER L'OFFRE
                                    </button>
                                </div>
                                
                                <p class="waiting-txt" v-if="gameStore.auction.offers.find(o => o.playerId === gameStore.myPlayerId)">
                                    ✅ Offre envoyée. En attente de la décision de {{ gameStore.players.find(p => p.id === gameStore.auction.initiatorId)?.name }}...
                                </p>
                            </div>
                        </div>

                        <!-- Waiting Screen -->
                        <div v-else class="auction-body waiting">
                            <div class="loader-ring"></div>
                            <p>Le marché aux enchères est ouvert. Attendez votre tour pour agir.</p>
                        </div>
                    </div>
                </div>
            </transition>

            <!-- Bank Auction Modal -->
            <transition name="slideright">
                <div v-if="gameStore.bankAuction && gameStore.bankAuction.status === 'bidding'" class="auction-overlay" @click.self="gameStore.withdrawBankAuction()">
                    <div class="auction-modal">
                        <div class="auction-header">
                            <Icon name="fluent-emoji:gavel" class="a-icon" />
                            <h2>ENCHÈRES PUBLIQUES</h2>
                            <p>La banque vend la propriété au plus offrant !</p>
                        </div>
                        <div class="auction-body">
                            <div class="auction-active-info">
                                <div class="offered-prop">
                                    <small>PROPRIÉTÉ EN JEU :</small>
                                    <div class="p-card-mini" style="margin-bottom: 15px;">
                                        <div class="p-color" :style="{ background: gameStore.board.find(t => t.id === gameStore.bankAuction.propertyId)?.color || '#334155' }"></div>
                                        <span>{{ gameStore.board.find(t => t.id === gameStore.bankAuction.propertyId)?.name }}</span>
                                    </div>
                                    <div class="current-bid" style="background: rgba(0,0,0,0.2); padding: 15px; border-radius: 10px;">
                                        <small style="color:#10b981; font-weight:800; letter-spacing:1px;">OFFRE ACTUELLE :</small>
                                        <div style="font-size: 1.8rem; font-weight: 950; color: white;">
                                           {{ gameStore.bankAuction.currentBid }} Ar
                                        </div>
                                        <div v-if="gameStore.bankAuction.highestBidderId" style="font-size: 0.85rem; color: #94a3b8; margin-top: 5px;">
                                            posée par <strong style="color:white;">{{ gameStore.players.find(p => p.id === gameStore.bankAuction.highestBidderId)?.name }}</strong>
                                        </div>
                                        <div v-else style="font-size: 0.85rem; color: #94a3b8; margin-top: 5px;">
                                            Aucune enchère pour le moment
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            
                            <div v-if="gameStore.bankAuction.activeBidders.includes(gameStore.myPlayerId)" class="offers-list">
                                <div v-if="gameStore.bankAuction.highestBidderId === gameStore.myPlayerId" class="waiting-txt" style="text-align:center;">
                                    ✅ Vous avez l'enchère la plus haute. En attente des autres...
                                </div>
                                <div v-else class="buy-actions-group" style="display: flex; flex-direction: column; gap: 10px;">
                                    <div style="text-align:center; font-size: 0.8rem; color: #94a3b8; margin-bottom: 5px;">
                                        💰 Votre solde : <strong style="color: #10b981;">{{ gameStore.players.find(p => p.id === gameStore.myPlayerId)?.money || 0 }} Ar</strong>
                                    </div>
                                    <div style="display: flex; gap: 10px; width: 100%;">
                                        <button class="btn-dashboard-mini roll" @click="gameStore.bidBankAuction(10)" :disabled="(gameStore.players.find(p => p.id === gameStore.myPlayerId)?.money || 0) < gameStore.bankAuction.currentBid + 10" style="flex:1; justify-content:center;">
                                            <Icon name="fluent-emoji:money-bag" /> +10 Ar
                                        </button>
                                        <button class="btn-dashboard-mini roll" @click="gameStore.bidBankAuction(50)" :disabled="(gameStore.players.find(p => p.id === gameStore.myPlayerId)?.money || 0) < gameStore.bankAuction.currentBid + 50" style="flex:1; justify-content:center;">
                                            <Icon name="fluent-emoji:money-bag" /> +50 Ar
                                        </button>
                                        <button class="btn-dashboard-mini roll" @click="gameStore.bidBankAuction(100)" :disabled="(gameStore.players.find(p => p.id === gameStore.myPlayerId)?.money || 0) < gameStore.bankAuction.currentBid + 100" style="flex:1; justify-content:center;">
                                            <Icon name="fluent-emoji:money-bag" /> +100
                                        </button>
                                    </div>
                                    <button class="btn-dashboard-mini skip" @click="gameStore.withdrawBankAuction()" style="width: 100%; justify-content:center;">
                                        SE COUCHER ❌
                                    </button>
                                </div>
                            </div>
                            <div v-else class="waiting-txt" style="text-align:center;">
                                Vous vous êtes couché.
                            </div>
                            
                            <div style="margin-top: 25px; font-size: 0.8rem; color: #64748b; font-weight:bold;">
                                JOUEURS RESTANTS : {{ gameStore.bankAuction.activeBidders.length }} / {{ gameStore.players.filter(p => !p.isBankrupt).length }}
                            </div>
                        </div>
                    </div>
                </div>
            </transition>

            <!-- Debt Resolution Modal -->
            <transition name="pop">
                <div v-if="gameStore.debt && gameStore.debt.playerId === gameStore.myPlayerId" class="modal-overlay debt-overlay" @click.self="gameStore.forceDeclareBankruptcy()">
                    <div class="auction-modal" style="border-color: #ef4444;">
                        <div class="auction-header">
                            <Icon name="fluent-emoji:warning" class="a-icon" />
                            <h2 style="color: #ef4444;">DETTE !</h2>
                            <p>Vous devez <strong style="color:#ef4444;">{{ gameStore.debt.amount }} Ar</strong>. Vendez des biens pour payer !</p>
                            <div style="margin-top: 10px; font-size: 1.4rem; font-weight: 950;" :style="{ color: gameStore.currentPlayer.money >= 0 ? '#10b981' : '#ef4444' }">
                                Solde : {{ gameStore.currentPlayer.money }} Ar
                            </div>
                        </div>
                        
                        <div class="auction-body">
                            <div class="props-selection-grid">
                                <div v-for="prop in gameStore.board.filter(t => t.ownerId === gameStore.myPlayerId)" :key="prop.id" 
                                     class="prop-bid-card debt-prop-card">
                                    <div class="p-color" :style="{ background: prop.color || '#334155' }"></div>
                                    <div class="p-name" style="font-size: 0.65rem; padding: 4px;">{{ prop.name }}</div>
                                    <div class="debt-prop-actions">
                                        <button v-if="!prop.isMortgaged && canMortgageOn(prop.id)" 
                                                class="debt-action-btn mortgage" 
                                                @click="gameStore.mortgageProperty(prop.id)">
                                            📋 {{ prop.mortgageValue }} Ar
                                        </button>
                                        <button v-if="(prop.houses || 0) > 0 && canSellOn(prop.id)" 
                                                class="debt-action-btn sell" 
                                                @click="gameStore.sellHouse(prop.id)">
                                            🏠 -1 (+{{ (prop.housePrice || 0) / 2 }})
                                        </button>
                                        <span v-if="prop.isMortgaged" class="debt-badge">HYPOTHÉQUÉ</span>
                                    </div>
                                </div>
                            </div>
                            
                            <button class="btn-cancel-auction" style="border-color: #ef4444; color: #ef4444; margin-top: 20px;" 
                                    @click="gameStore.forceDeclareBankruptcy()">
                                💀 DÉCLARER FAILLITE
                            </button>
                        </div>
                    </div>
                </div>
            </transition>

            <!-- Chance/Chest Modal with Flip Effect -->
            <transition name="pop">
                <div v-if="showCardModal && gameStore.currentCardText" class="modal-overlay" @click.self="gameStore.dismissCard()">
                    <div class="card-flip-container" :class="{ 'is-flipped': isCardFlipped }">
                        <div class="card-inner">
                            <!-- Back (Hidden Content) -->
                            <div class="card-face back-face" :class="gameStore.currentCardType">
                                <div class="card-back-design">
                                    <span class="q-mark">?</span>
                                    <div class="card-type-label">{{ gameStore.currentCardType === 'chance' ? 'CHANCE' : 'TRÉSOR' }}</div>
                                </div>
                            </div>
                            <!-- Front (Revealed Content) -->
                            <div class="card-face front-face">
                                <div class="card-brand" :style="{ borderColor: gameStore.currentCardType === 'chance' ? '#f59e0b' : '#3b82f6' }">
                                    {{ gameStore.currentCardType === 'chance' ? 'CHANCE' : 'TRÉSOR DE PIRATE' }}
                                </div>
                                <div class="card-body">
                                    <p v-if="gameStore.currentCardText">{{ gameStore.currentCardText }}</p>
                                    <p v-else class="loading-card">Chargement du destin...</p>
                                </div>
                                <button v-if="gameStore.currentCardText" class="btn-card-ok" @click="gameStore.dismissCard()">D'ACCORD</button>
                            </div>
                        </div>
                    </div>
                </div>
            </transition>
            <!-- Floating Money Notifications -->
            <div class="animation-overlay">
                <div v-for="note in floatingNotes" :key="note.id" 
                     :class="['floating-note', `floating-note-${note.id}`]"
                     :style="{ left: note.x + 'px', top: note.y + 'px', color: note.color }">
                    {{ note.text }}
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;900&display=swap');

/* --- UTILITIES & THEME --- */
.luxe-theme {
    background: #0f172a; color: #f8fafc; font-family: 'Outfit', sans-serif;
    height: 100vh; width: 100vw; overflow: hidden;
    box-sizing: border-box;
}
.luxe-theme *, .luxe-theme *::before, .luxe-theme *::after {
    box-sizing: border-box;
}

/* --- VICTORY & SETTINGS STYLES --- */
.host-settings-luxe {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 15px;
    margin: 15px 0;
    text-align: left;
}
.setting-item label {
    display: block;
    font-size: 0.65rem;
    font-weight: 950;
    color: #f8fafc;
    letter-spacing: 2px;
    margin-bottom: 10px;
}
.luxe-select {
    width: 100%;
    background: #1e293b;
    border: 2px solid rgba(255, 255, 255, 0.1);
    color: white;
    padding: 10px;
    border-radius: 10px;
    font-family: 'Outfit', sans-serif;
    font-weight: 700;
    cursor: pointer;
    outline: none;
    transition: 0.3s;
}
.luxe-select:focus {
    border-color: #ef4444;
    box-shadow: 0 0 15px rgba(251, 191, 36, 0.2);
}
.setting-hint {
    font-size: 0.75rem;
    color: #94a3b8;
    margin-top: 8px;
    font-style: italic;
}

.objective-box {
    border-left: 1px solid rgba(255, 255, 255, 0.1) !important;
    padding-left: 15px !important;
}
.goal-val {
    color: #10b981 !important;
}

/* Victory Overlay & Card */
.victory-overlay {
    z-index: 9999;
    background: rgba(15, 23, 42, 0.95);
    backdrop-filter: blur(10px);
}
.victory-card {
    background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
    border: 2px solid #10b981;
    border-radius: 30px;
    padding: 40px;
    text-align: center;
    max-width: 450px;
    width: 90%;
    box-shadow: 0 25px 50px -12px rgba(251, 191, 36, 0.25);
    position: relative;
    overflow: hidden;
}
.victory-confetti {
    font-size: 3rem;
    margin-bottom: 20px;
    animation: bounce 2s infinite;
    display: flex;
    justify-content: center;
    color: #10b981;
}
.winner-avatar {
    width: 80px;
    height: 80px;
    border-radius: 20px;
    margin: 0 auto 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.5rem;
    font-weight: 950;
    color: white;
    border: 4px solid white;
    box-shadow: 0 10px 20px rgba(0,0,0,0.3);
}
.victory-header h2 {
    color: #ef4444;
    font-size: 1.2rem;
    font-weight: 950;
    letter-spacing: 4px;
    margin-bottom: 5px;
}
.winner-name {
    font-size: 3rem;
    font-weight: 950;
    color: white;
    margin-bottom: 10px;
    text-shadow: 0 0 20px rgba(255,255,255,0.2);
}

/* Icon general styling */
.icon, .n-icon, .a-icon, .quit-icon, .user-icon {
    display: flex;
    align-items: center;
    justify-content: center;
}
.victory-reason {
    font-size: 1.1rem;
    color: #94a3b8;
    font-style: italic;
}
.victory-stats {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin: 30px 0;
    padding: 20px;
    background: rgba(255,255,255,0.03);
    border-radius: 20px;
}
.v-stat {
    display: flex;
    flex-direction: column;
}
.v-stat label {
    font-size: 0.7rem;
    font-weight: 950;
    color: #64748b;
    letter-spacing: 2px;
}
.v-stat span {
    font-size: 1.5rem;
    font-weight: 950;
    color: #10b981;
}
.btn-victory-exit {
    background: #10b981;
    color: #0f172a;
    border: none;
    padding: 15px 40px;
    border-radius: 15px;
    font-weight: 950;
    font-size: 1.1rem;
    cursor: pointer;
    transition: 0.3s;
    box-shadow: 0 10px 20px rgba(251, 191, 36, 0.3);
}
.btn-victory-exit:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(251, 191, 36, 0.5);
}

@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
}

.glass-morphism {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(25px);
    border: 1px solid rgba(255, 255, 255, 0.1);
}

/* --- INITIALIZING OVERLAY --- */
.initializing-overlay {
    position: fixed; inset: 0; background: #0f172a; z-index: 9999;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    color: white; font-family: 'Outfit', sans-serif;
}
.loader { font-size: 4rem; margin-bottom: 20px; animation: float 2s ease-in-out infinite; }
@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
.initializing-overlay p { font-weight: 800; letter-spacing: 2px; text-transform: uppercase; opacity: 0.8; }

/* --- SETUP SCREEN --- */
.setup-screen {
    position: fixed; inset: 0; z-index: 1000;
    display: flex; align-items: center; justify-content: center;
    background: radial-gradient(circle at center, #1e293b 0%, #0f172a 100%);
}
.setup-dialog {
    width: 90%; max-width: 480px; padding: 40px; border-radius: 40px; text-align: center;
    box-shadow: 0 40px 120px rgba(0,0,0,0.6); border: 1px solid rgba(255,255,255,0.1);
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    background: rgba(15, 23, 42, 0.85); backdrop-filter: blur(20px);
    max-height: 85vh; display: flex; flex-direction: column; overflow: hidden;
    overflow-x: hidden;
}
/* Expand width if joined in room OR if active rooms list is visible */
.setup-dialog.is-in-room, .setup-dialog:has(.active-rooms-list) { max-width: 850px; text-align: left; min-width: 400px; }
.setup-dialog.is-in-room { max-width: 1000px; height: 80vh; }
.setup-brand { display: flex; align-items: center; justify-content: center; gap: 20px; margin-bottom: 25px; flex-shrink: 0; width: 100%; }
.is-in-room .setup-brand { 
    justify-content: space-between; margin-bottom: 25px; padding-bottom: 20px; 
    border-bottom: 1px solid rgba(255,255,255,0.1); 
}
.brand-icon { 
    font-size: 3.5rem; color: #ef4444;
    filter: drop-shadow(0 0 20px rgba(239, 68, 68, 0.3));
}
.is-in-room .brand-logo-container { width: 50px; height: 50px; }
.setup-brand h1 { font-size: 2rem; font-weight: 950; letter-spacing: -1px; margin: 0; line-height: 1; }
.brand-sub { font-size: 0.7rem; letter-spacing: 3px; color: #10b981; font-weight: 900; opacity: 0.8; }
.brand-text { display: flex; flex-direction: column; justify-content: center; }
.setup-brand:not(.is-in-room) .brand-text { text-align: center; }
.is-in-room .brand-text { text-align: left; }

.setup-body { display: flex; gap: 30px; overflow: hidden; flex: 1; }
.setup-panel-left { width: 320px; flex-shrink: 0; display: flex; flex-direction: column; gap: 20px; overflow-y: auto; padding-right: 15px; border-right: 1px solid rgba(255,255,255,0.05); }
.setup-panel-right { flex: 1; min-width: 0; display: flex; flex-direction: column; overflow-y: auto; padding-right: 5px; }

.lobby-players-grid { 
    display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); 
    gap: 15px; padding: 10px 0;
}
.lobby-player-card {
    background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05);
    border-radius: 20px; padding: 20px; text-align: center;
    transition: all 0.3s; display: flex; flex-direction: column; align-items: center; gap: 12px;
    position: relative; overflow: hidden;
}
.lobby-player-card:hover { 
    background: rgba(255,255,255,0.05); transform: translateY(-3px); 
    border-color: var(--p-color); box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}
.p-card-avatar-large {
    width: 64px; height: 64px; border-radius: 20px; border: 3px solid white;
    display: flex; align-items: center; justify-content: center;
    font-weight: 950; font-size: 1.5rem; color: white;
    box-shadow: 0 10px 20px rgba(0,0,0,0.3); position: relative;
}
.host-badge {
    position: absolute; top: -8px; right: -8px; background: #ef4444; color: white;
    width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
    font-size: 0.8rem; border: 2px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);
}
.p-card-info { display: flex; flex-direction: column; gap: 2px; }
.p-card-name { font-weight: 800; font-size: 1rem; color: #f8fafc; }
.p-card-status { font-size: 0.65rem; font-weight: 900; color: #06b6d4; letter-spacing: 1px; }

.is-in-room .setup-inputs { margin: 0; }
.setup-inputs { margin: 30px 0; display: flex; flex-direction: column; gap: 15px; }
.form-group { text-align: left; }
.form-group label { font-size: 0.7rem; font-weight: 950; color: #64748b; margin-left: 12px; margin-bottom: 8px; display: block; letter-spacing: 1px; }
.form-group input { 
    width: 100%; background: rgba(0,0,0,0.4); border: 2px solid rgba(255,255,255,0.05);
    padding: 15px 20px; border-radius: 15px; color: white; font-size: 1rem; font-weight: 600;
    transition: all 0.3s;
}
.form-group input:focus { outline: none; border-color: #10b981; background: rgba(16, 185, 129, 0.05); }

.setup-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
.btn-primary { padding: 18px; border-radius: 18px; border: none; font-weight: 950; cursor: pointer; color: white; transition: all 0.3s; font-size: 0.95rem; }
.btn-primary.create { background: #10b981; box-shadow: 0 10px 20px rgba(16, 185, 129, 0.2); }
.btn-primary.join { background: #6366f1; box-shadow: 0 10px 20px rgba(99, 102, 241, 0.2); }
.btn-primary:hover { transform: translateY(-3px); filter: brightness(1.1); }

.room-settings-panel { display: flex; flex-direction: column; gap: 20px; }
.waiting-divider { margin: 15px 0; font-size: 0.75rem; font-weight: 900; color: #64748b; letter-spacing: 2px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 10px; text-transform: uppercase; }
.waiting-players { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px; }
.btn-start { width: 100%; padding: 18px; border-radius: 18px; background: #10b981; color: white; font-weight: 950; font-size: 1.1rem; cursor: pointer; box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3); border: none; margin-top: 10px; }
.btn-cancel-session { width: 100%; padding: 12px; background: transparent; border: 1px solid rgba(255,255,255,0.1); color: #64748b; border-radius: 12px; font-weight: 800; cursor: pointer; font-size: 0.8rem; margin-top: 5px; transition: 0.3s; }
.btn-cancel-session:hover { color: #ef4444; border-color: #ef4444; background: rgba(239, 68, 68, 0.05); }

.btn-delete-room { width: 100%; padding: 12px; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); color: #ef4444; border-radius: 12px; font-weight: 800; cursor: pointer; font-size: 0.8rem; margin-top: 5px; transition: 0.3s; }
.btn-delete-room:hover { background: #ef4444; color: white; }

.guest-info-box { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); border-radius: 18px; padding: 20px; display: flex; flex-direction: column; gap: 10px; }
.info-row { display: flex; justify-content: space-between; font-size: 0.9rem; }
.info-row span { color: #64748b; font-weight: 700; }
.info-row strong { color: #10b981; font-weight: 900; }

/* Auth Styles */
.auth-box { display: flex; flex-direction: column; gap: 20px; }
.auth-tabs { display: flex; background: rgba(0,0,0,0.3); border-radius: 12px; padding: 4px; gap: 4px; }
.auth-tabs button { flex: 1; padding: 10px; border: none; background: transparent; color: #64748b; font-weight: 800; font-size: 0.75rem; border-radius: 8px; cursor: pointer; transition: 0.2s; }
.auth-tabs button.active { background: #10b981; color: white; }
.auth-form { display: flex; flex-direction: column; gap: 15px; }
.auth-error { color: #f87171; font-size: 0.75rem; font-weight: 700; background: rgba(239, 68, 68, 0.1); padding: 10px; border-radius: 8px; border: 1px solid rgba(239, 68, 68, 0.2); }

.auth-divider { 
    display: flex; align-items: center; gap: 15px; margin: 5px 0;
    color: #475569; font-size: 0.65rem; font-weight: 900;
}
.auth-divider::before, .auth-divider::after { content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.05); }

.btn-guest-mode { 
    background: transparent; border: 1px solid rgba(255,255,255,0.1); 
    color: #94a3b8; padding: 12px; border-radius: 12px; font-weight: 800;
    cursor: pointer; transition: 0.2s; font-size: 0.8rem;
}
.btn-guest-mode:hover { background: rgba(255,255,255,0.05); color: #fff; }

.btn-back-to-auth {
    display: flex; align-items: center; gap: 8px; background: transparent; 
    border: none; color: #6366f1; font-weight: 800; font-size: 0.75rem;
    cursor: pointer; padding: 0; margin-bottom: 15px; transition: 0.2s;
}
.btn-back-to-auth:hover { color: #818cf8; transform: translateX(-5px); }

.setup-main-controls { display: flex; flex-direction: column; gap: 15px; }

.user-authenticated-box { display: flex; flex-direction: column; gap: 20px; }
.user-profile-mini { display: flex; align-items: center; gap: 12px; background: rgba(16, 185, 129, 0.05); padding: 15px; border-radius: 15px; border: 1px solid rgba(16, 185, 129, 0.1); position: relative; }
.user-avatar { width: 40px; height: 40px; background: #10b981; color: white; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: 950; font-size: 1.2rem; }
.user-name { font-weight: 950; font-size: 0.9rem; color: #fff; line-height: 1.2; }
.user-email { font-size: 0.7rem; color: #64748b; font-weight: 600; }
.btn-logout { background: transparent; border: none; color: #64748b; cursor: pointer; padding: 5px; transition: 0.2s; margin-left: auto; }
.btn-logout:hover { color: #ef4444; transform: scale(1.1); }

/* Token Selector Styles */
.token-selector { margin-top: 15px; }
.token-selector-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.selected-token-display { 
    background: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.3);
    padding: 2px 10px; border-radius: 20px; color: #10b981; font-size: 0.75rem; 
    font-weight: 800; letter-spacing: 0.5px;
}
.token-grid { 
    display: grid; 
    grid-template-columns: repeat(auto-fill, minmax(60px, 1fr)); 
    gap: 12px; 
    background: rgba(0,0,0,0.25); padding: 15px; border-radius: 20px;
    max-height: 250px; overflow-y: auto;
    overflow-x: hidden;
    border: 1px solid rgba(255,255,255,0.03);
    width: 100%;
    box-sizing: border-box;
}
.token-grid::-webkit-scrollbar { width: 5px; }
.token-grid::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }

.token-option { 
    aspect-ratio: 1; padding: 2px; border-radius: 12px; border: 2px solid transparent;
    background: rgba(255,255,255,0.03); cursor: pointer; transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    display: flex; align-items: center; justify-content: center; outline: none;
}
.token-preview { width: 100%; height: 100%; padding: 6px; display: flex; align-items: center; justify-content: center; }
.token-option img { width: 100%; height: 100%; object-fit: contain; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3)); transition: 0.3s; }
.token-option:hover { background: rgba(255,255,255,0.08); transform: scale(1.05); }
.token-option:hover img { transform: scale(1.1); }
.token-option.active { border-color: #10b981; background: rgba(16, 185, 129, 0.1); box-shadow: 0 0 15px rgba(16, 185, 129, 0.2); }
.token-option.active img { transform: scale(1.15); filter: drop-shadow(0 4px 8px rgba(0,0,0,0.4)); }

@media (max-width: 600px) {
    .token-grid { 
        grid-template-columns: repeat(auto-fill, minmax(55px, 1fr)); 
        gap: 8px; 
        max-height: 220px; 
        padding: 12px; 
    }
    .token-option { border-radius: 12px; }
    .token-preview { padding: 5px; }
}

.active-rooms-list { margin-top: 0; text-align: left; }
.rooms-header { font-weight: 950; font-size: 0.7rem; color: #06b6d4; letter-spacing: 2px; margin-bottom: 12px; }
.rooms-scroll { max-height: 200px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; padding-right: 5px; }
.room-item { background: rgba(255,255,255,0.03); padding: 12px 18px; border-radius: 15px; display: flex; justify-content: space-between; align-items: center; cursor: pointer; transition: 0.2s; border: 1px solid transparent; }
.room-item:hover { background: rgba(59, 130, 246, 0.1); border-color: rgba(59, 130, 246, 0.3); }
.room-id { font-weight: 900; color: #fff; font-size: 1rem; }
.room-players { font-weight: 800; color: #64748b; font-size: 0.85rem; display: flex; align-items: center; gap: 6px; }

/* Responsive adjustments */
@media (max-width: 900px) {
    .setup-dialog.is-in-room { width: 95%; max-height: 90vh; padding: 30px; height: auto; }
    .setup-body { flex-direction: column; gap: 30px; overflow-y: visible; flex: none; }
    .setup-panel-left, .setup-panel-right { width: 100%; border-right: none; padding-right: 0; }
    .setup-dialog { overflow-y: auto; } /* Allow whole dialog to scroll on mobile */
}

@media (max-width: 600px) {
    .setup-dialog { padding: 25px; border-radius: 30px; }
    .setup-brand { flex-direction: column; gap: 10px; margin-bottom: 25px; }
    .setup-brand h1 { font-size: 2rem; }
    .brand-sub { font-size: 0.65rem; letter-spacing: 2px; }
    .brand-text { text-align: center; }
    .form-group input { padding: 15px 20px; font-size: 1rem; }
    .btn-primary { padding: 16px; font-size: 0.9rem; }
    .btn-start { padding: 16px; font-size: 1rem; }
}

/* --- GAME INTERFACE LAYOUT --- */
.game-interface-new { display: flex; height: 100vh; width: 100vw; background: #0f172a; }

.side-panel-new { 
    width: 320px; height: 100%; display: flex; flex-direction: column; padding: 25px;
    background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(12px);
    border-right: 1px solid rgba(255, 255, 255, 0.1); z-index: 100;
}

.game-main-content { flex: 1; display: flex; flex-direction: column; height: 100%; position: relative; }

.board-viewport {
    flex: 1; display: flex; align-items: center; justify-content: center; 
    padding: 20px; overflow: hidden; background: radial-gradient(circle at center, #1e293b 0%, #0f172a 100%);
}

.board-2d-container { height: 100%; aspect-ratio: 1/1; max-height: calc(100vh - 140px); display: flex; align-items: center; justify-content: center; transform: translateZ(0); }

/* DASHBOARD */
.dashboard-panel-new { background: #0f172a; border-top: 1px solid rgba(255,255,255,0.1); padding: 15px 25px; display: flex; align-items: center; }
.dashboard-content-new { width: 100%; display: flex; align-items: center; justify-content: space-between; }
.dash-left { display: flex; align-items: center; gap: 20px; flex: 1; }

.jail-controls { display: flex; flex-direction: column; gap: 8px; width: 100%; align-items: flex-start; }
.jail-status { font-weight: 800; font-size: 0.8rem; color: #ef4444; text-transform: uppercase; letter-spacing: 1px; }

.btn-dashboard-mini { background: transparent; }

/* --- SIDEBAR COMPONENTS --- */
.status-header { 
    padding: 0 10px; border-radius: 0; background: transparent; 
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 10px; border: none; gap: 8px; height: 35px;
}
.header-logo-box {
    background: transparent; padding: 0; display: flex; align-items: center; justify-content: center;
}
.header-lemur { width: 28px; height: auto; filter: drop-shadow(0 0 5px rgba(239, 68, 68, 0.3)); }

.header-info-box {
    flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center;
    background: transparent; padding: 0;
}
.header-room-box {
    background: transparent; padding: 0;
    display: flex; flex-direction: column; align-items: flex-end; justify-content: center;
    min-width: 60px;
}

.header-room-box small { display: block; font-size: 0.45rem; font-weight: 900; color: #64748b; letter-spacing: 1.5px; line-height: 1; margin-bottom: 2px; }
.header-room-box .room-code { font-weight: 950; font-size: 0.75rem; color: #94a3b8; }

.status-header.my-turn .header-lemur { 
    filter: drop-shadow(0 0 10px #8b5cf6);
    animation: pulse-gold 2s infinite;
}
.status-header.my-turn .turn-indicator { color: #8b5cf6; opacity: 1; }
.status-header.my-turn .room-code { color: #8b5cf6; }

@keyframes pulse-gold {
    0% { transform: scale(1); }
    50% { transform: scale(1.1); }
    100% { transform: scale(1); }
}

.turn-indicator { font-size: 0.5rem; font-weight: 950; letter-spacing: 1.5px; text-transform: uppercase; opacity: 0.6; color: #94a3b8; }
.current-p-name { font-size: 0.85rem; font-weight: 800; display: flex; align-items: center; gap: 5px; color: white; }
.header-flag { width: 12px; height: 12px; border-radius: 50%; }

.players-vertical-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px; max-height: 45vh; overflow-y: auto; padding-right: 5px; }
.players-vertical-list::-webkit-scrollbar { width: 6px; }
.players-vertical-list::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); border-radius: 10px; }
.players-vertical-list::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
.players-vertical-list::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
.player-card-luxe { 
    display: flex; align-items: center; gap: 12px; padding: 10px; border-radius: 18px; 
    background: rgba(255,255,255,0.03); border: 1px solid transparent; transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.player-card-luxe.active { border-color: #10b981; background: rgba(16, 185, 129, 0.1); transform: translateX(5px); }
.p-card-avatar { width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: 950; font-size: 1.1rem; border: 2px solid white; box-shadow: 0 5px 10px rgba(0,0,0,0.4); letter-spacing: 1px; }
.p-card-top .name { font-weight: 800; font-size: 1rem; color: #f1f5f9; }
.p-card-money { font-weight: 950; font-size: 1.1rem; color: #10b981; margin-top: 1px; }

.jail-tag { 
    background: #ef4444; color: white; padding: 4px; border-radius: 6px; 
    font-size: 0.9rem; display: flex; align-items: center; justify-content: center;
}
.jail-card-badge {
    background: rgba(59, 130, 246, 0.2); color: #60a5fa; padding: 2px 6px; border-radius: 6px;
    font-size: 0.7rem; font-weight: 900; display: flex; align-items: center; gap: 3px;
    border: 1px solid rgba(59, 130, 246, 0.3);
}

.sidebar-logs-container { 
    flex: 1; margin-bottom: 25px; overflow-y: auto; padding-right: 5px;
    display: flex; flex-direction: column;
}
.log-heading { font-size: 0.75rem; font-weight: 950; color: #64748b; margin-bottom: 12px; letter-spacing: 2px; }
.logs-wrapper { display: flex; flex-direction: column; gap: 10px; }
.sidebar-log-entry { 
    font-size: 0.78rem; color: rgba(255,255,255,0.7); font-weight: 500;
    padding: 8px 10px; border-bottom: 1px solid rgba(255,255,255,0.04);
    line-height: 1.5; display: flex; gap: 8px; align-items: flex-start;
    border-left: 3px solid transparent; border-radius: 0 8px 8px 0;
    background: transparent; transition: all 0.3s;
}
.log-time { 
    font-size: 0.65rem; color: #475569; font-weight: 800; min-width: 38px; 
    flex-shrink: 0; padding-top: 1px; font-family: monospace;
}
.log-msg { flex: 1; word-break: break-word; }
.sidebar-log-entry.newest { 
    color: #f1f5f9; font-weight: 700; font-size: 0.82rem;
    background: rgba(255,255,255,0.04);
}
/* Type-based color accents */
.sidebar-log-entry.log-turn { border-left-color: #6366f1; } 
.sidebar-log-entry.log-turn .log-time { color: #818cf8; }
.sidebar-log-entry.log-buy { border-left-color: #10b981; background: rgba(16, 185, 129, 0.05); }
.sidebar-log-entry.log-buy .log-msg { color: #6ee7b7; }
.sidebar-log-entry.log-rent { border-left-color: #ef4444; background: rgba(239, 68, 68, 0.05); }
.sidebar-log-entry.log-rent .log-msg { color: #fca5a5; }
.sidebar-log-entry.log-jail { border-left-color: #f59e0b; background: rgba(245, 158, 11, 0.04); }
.sidebar-log-entry.log-go { border-left-color: #22d3ee; }
.sidebar-log-entry.log-go .log-msg { color: #a5f3fc; }
.sidebar-log-entry.log-build { border-left-color: #8b5cf6; background: rgba(139, 92, 246, 0.05); }
.sidebar-log-entry.log-double { border-left-color: #ef4444; }
.sidebar-log-entry.log-double .log-msg { color: #fde68a; font-weight: 700; }
.sidebar-log-entry.log-bankrupt { border-left-color: #ef4444; background: rgba(239, 68, 68, 0.08); }
.sidebar-log-entry.log-bankrupt .log-msg { color: #fca5a5; font-weight: 800; }
.sidebar-log-entry.log-trade { border-left-color: #a855f7; background: rgba(168, 85, 247, 0.05); }
.sidebar-log-entry.log-mortgage { border-left-color: #64748b; }
.sidebar-log-entry.log-debt { border-left-color: #ef4444; }
.sidebar-log-entry.log-debt .log-msg { color: #fca5a5; }

.quick-props h3 { font-size: 0.75rem; font-weight: 950; color: #64748b; margin-bottom: 12px; letter-spacing: 2px; }
.props-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; max-height: 250px; overflow-y: auto; padding-bottom: 20px; }
.prop-mini-tile { 
    width: 100%; aspect-ratio: 1 / 1.1; border-radius: 10px; cursor: pointer; border: 2.5px solid rgba(255,255,255,0.1); 
    position: relative; background: #f8fafc; overflow: hidden; display: flex; flex-direction: column;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2); transition: transform 0.2s;
    container-type: inline-size;
}
.prop-mini-tile:hover { transform: translateY(-3px) scale(1.05); z-index: 10; border-color: white; }
.mini-deed-color { height: 20px; width: 100%; border-bottom: 2px solid #1e293b; }
.mini-deed-name { flex: 1; display: flex; align-items: center; justify-content: center; font-size: 0.5rem; font-weight: 950; color: #1e293b; text-align: center; text-transform: uppercase; padding: 4px; line-height: 1.1; overflow: hidden; }
.mini-h-count { position: absolute; bottom: 3px; right: 3px; min-width: 16px; height: 16px; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: 950; background: #10b981; color: white; border-radius: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.3); padding: 0 2px; }
.mini-deed-mobile-initials { display: none; }
.prop-mini-tile.is-mortgaged { opacity: 0.4; filter: grayscale(1); }

.btn-quit-game {
    margin-top: auto;
    background: rgba(239, 68, 68, 0.1);
    color: #ef4444;
    border: 1px solid rgba(239, 68, 68, 0.2);
    padding: 12px;
    border-radius: 12px;
    font-weight: 900;
    font-size: 0.75rem;
    letter-spacing: 1px;
    cursor: pointer;
    transition: all 0.3s;
    text-transform: uppercase;
}
.btn-quit-game:hover {
    background: #ef4444;
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(239, 68, 68, 0.3);
}

/* --- MOBILE UI TOGGLES --- */
.btn-toggle-info-mobile {
    display: none;
    width: 100%;
    padding: 12px;
    margin: 10px 0;
    background: rgba(251, 191, 36, 0.1);
    border: 1px dashed #10b981;
    color: #10b981;
    font-weight: 950;
    font-size: 0.8rem;
    border-radius: 12px;
    cursor: pointer;
    letter-spacing: 2px;
    transition: all 0.3s;
}
.btn-toggle-info-mobile:hover {
    background: #10b981;
    color: black;
}

/* --- BOARD DESIGN --- */
.board-2d { 
    display: grid; 
    grid-template-columns: 1.5fr repeat(9, 1fr) 1.5fr; 
    grid-template-rows: 1.5fr repeat(9, 1fr) 1.5fr;
    width: 100%; height: 100%; background: #ced4da; border: 1px solid #adb5bd;
    box-shadow: 0 40px 80px rgba(0,0,0,0.5); border-radius: 12px; overflow: hidden;
    position: relative;
    container-type: size;
    background-image: 
        radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, transparent 100%),
        url("https://www.transparenttextures.com/patterns/carbon-fibre.png"); /* Subtle texture */
    background-blend-mode: overlay;
}

.tile-2d { 
    background: #fdfdfd; border: 1px solid #adb5bd; position: relative; 
    display: flex; flex-direction: column; cursor: pointer; transition: 0.2s;
    user-select: none; min-width: 0; min-height: 0; overflow: hidden;
}
.tile-2d:hover { background: #fff; z-index: 10; transform: scale(1.05); box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
.tile-2d.mortgaged { background: #e9ecef !important; opacity: 0.8; }
.tile-2d.mortgaged::after { content: 'HYPOTHÉQUÉ'; position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 0.4rem; font-weight: 950; color: #ef4444; background: rgba(0,0,0,0.05); transform: rotate(-45deg); letter-spacing: 1px; }

.tile-2d.auction { background: #fffcf0; }
.tile-2d.auction .tile-special-icon { color: #f59e0b; }

.tile-2d-color { z-index: 2; height: 28%; border-bottom: none; display: flex; align-items: center; justify-content: center; position: relative; flex: none; }

/* Edge Specific Uniformity */
.tile-top { flex-direction: column-reverse; }
.tile-top .tile-2d-color, .tile-top .tile-special-icon { border-bottom: none; border-top: none; }

.tile-left { flex-direction: row-reverse; }
.tile-left .tile-2d-color, .tile-left .tile-special-icon { height: 100%; width: 28%; border-bottom: none; border-left: none; flex: none; }
.tile-left .tile-special-icon { font-size: 1.1rem; }
.tile-left .tile-2d-content { padding: 0; justify-content: center; flex: 1; }

.tile-right { flex-direction: row; }
.tile-right .tile-2d-color, .tile-right .tile-special-icon { height: 100%; width: 28%; border-bottom: none; border-right: none; flex: none; }
.tile-right .tile-special-icon { font-size: 1.1rem; }
.tile-right .tile-2d-content { padding: 0; justify-content: center; flex: 1; }

.house-container { 
    display: flex; gap: 1px; width: 100%; height: 100%; 
    align-items: center; justify-content: center; 
}
.mini-house { font-size: 0.65rem; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.3)); }
.hotel-indicator { font-size: 0.9rem; }

.tile-special-icon { 
    height: 28%; z-index: 2; border-bottom: none; display: flex; 
    align-items: center; justify-content: center; font-size: 1.8rem; 
    position: relative; flex: none; color: #475569;
}
.utility-container { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; padding: 2px; }
.utility-logo { width: 90%; height: 90%; object-fit: contain; }

.tile-2d-content { 
    flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; 
    padding: 2px; text-align: center; min-width: 0; min-height: 0; overflow: hidden;
    container-type: inline-size;
    position: relative;
}
.t-name { 
    color: #1e293b; text-transform: uppercase; line-height: 1.1; 
    width: 98%; text-align: center; 
    overflow: visible;
    margin: 0 auto;
}
.t-name.single-word { 
    font-size: clamp(0.2rem, 10cqi, 0.45rem); 
    font-weight: 800; 
    white-space: nowrap;
}
.t-name.multi-word { 
    font-size: clamp(0.18rem, 8.5cqi, 0.4rem); 
    font-weight: 700; 
    white-space: normal;
    word-break: break-word;
}
.t-price { font-size: clamp(0.15rem, 7.5cqi, 0.35rem); font-weight: 700; color: #495057; margin-top: 1px; }

.quick-upgrade-btn {
    pointer-events: auto;
    position: absolute;
    top: 5px;
    right: 5px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #10b981;
    color: white;
    font-size: 0.6rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    cursor: pointer;
    box-shadow: 0 2px 5px rgba(0,0,0,0.3);
    transition: transform 0.2s;
    z-index: 50;
}
.quick-upgrade-btn:hover { transform: scale(1.2); }
.quick-upgrade-btn:active { transform: scale(0.9); }

.t-tokens { position: absolute; bottom: 8px; left: 8px; right: 8px; display: flex; flex-wrap: wrap; justify-content: center; gap: 3px; z-index: 3; pointer-events: none; }
.token-2d { 
    width: 28px; height: 28px; border-radius: 50%; border: 3px solid white; 
    display: flex; align-items: center; justify-content: center; 
    box-shadow: 0 5px 10px rgba(0,0,0,0.4); transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
    background: rgba(15, 23, 42, 0.9);
}
.token-img { width: 85%; height: 85%; object-fit: contain; }

.board-center { 
    grid-column: 2 / 11; grid-row: 2 / 11; background: #e9ecef; 
    display: flex; align-items: center; justify-content: center; position: relative;
    border: 1px solid #adb5bd; overflow: hidden;
}
.board-center::before {
    content: ''; position: absolute; inset: 0; opacity: 0.03;
    background-image: radial-gradient(#000 1px, transparent 1px);
    background-size: 20px 20px;
}

.center-island-container {
    position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
    pointer-events: none; z-index: 1; opacity: 0.2;
}
.madagascar-map-img { 
    width: 60%; height: 60%; object-fit: contain; 
    transform: translate(11cqw, 11cqw) rotate(30deg); /* Relative to board size */
    filter: drop-shadow(0 0 15px rgba(0,0,0,0.1));
}

.center-inner { text-align: center; width: 95%; position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; transform: translateY(15px); }
.center-brand-logo { font-size: clamp(1.5rem, 5vw, 4.2rem); font-weight: 950; color: #ef4444; text-shadow: 3px 3px 0 white; letter-spacing: -2px; margin-bottom: 5px; transform: translate(-2cqw, -12cqw) rotate(-45deg); }
.center-edition-tag { font-weight: 900; letter-spacing: 8px; color: #495057; font-size: 0.9rem; border-top: 3px solid #495057; display: inline-block; padding-top: 6px; text-transform: uppercase; transform: translate(2cqw, -12cqw) rotate(-45deg); }

.ownership-frame { position: absolute; inset: 0; z-index: 5; pointer-events: none; }
.frame-edge { position: absolute; display: flex; }
.edge-bottom { bottom: 0; left: 0; right: 0; height: 12px; clip-path: polygon(0% 100%, 12px 0%, calc(100% - 12px) 0%, 100% 100%); }
.edge-left { top: 0; bottom: 0; left: 0; width: 12px; flex-direction: column; clip-path: polygon(0% 0%, 100% 12px, 100% calc(100% - 12px), 0% 100%); }
.edge-top { top: 0; left: 0; right: 0; height: 12px; clip-path: polygon(0% 0%, 100% 0%, calc(100% - 12px) 100%, 12px 100%); }
.edge-right { top: 0; bottom: 0; right: 0; width: 12px; flex-direction: column; clip-path: polygon(100% 0%, 100% 100%, 0% calc(100% - 12px), 0% 12px); }

.f-seg { flex: 1; transition: all 0.5s; position: relative; opacity: 0; display: flex; align-items: center; justify-content: center; }
.f-seg.is-owned { opacity: 1; box-shadow: 0 0 10px rgba(0,0,0,0.2); }
.f-initials { font-size: 0.5rem; font-weight: 950; color: white; text-shadow: 0 1px 2px rgba(0,0,0,0.5); text-transform: uppercase; letter-spacing: 1px; }

.edge-left .f-initials, .edge-right .f-initials { transform: rotate(90deg); }

.dashboard-panel-new {
    width: 100%; background: #0f172a; border-top: 2px solid rgba(255,255,255,0.05);
    padding: 12px 40px; z-index: 1001; position: relative; min-height: 80px;
    display: flex; align-items: center;
}

.dashboard-content-new {
    display: flex; align-items: center; justify-content: space-between;
    width: 100%; max-width: 1400px; margin: 0 auto;
}

.dashboard-waiting-new {
    width: 100%; display: flex; align-items: center; justify-content: center;
    color: #64748b; font-weight: 800; font-size: 0.9rem; letter-spacing: 1px;
}
.wait-p-info { display: flex; align-items: center; gap: 15px; }
.wait-dot { width: 8px; height: 8px; background: #10b981; border-radius: 50%; box-shadow: 0 0 10px #10b981; animation: pulse 1.5s infinite; }

.btn-dashboard-mini {
    border: none; padding: 10px 25px; border-radius: 12px; font-weight: 950; 
    font-size: 0.9rem; cursor: pointer; transition: all 0.2s ease;
    display: flex; align-items: center; gap: 8px;
}
.btn-dashboard-mini:hover { transform: translateY(-2px); filter: brightness(1.2); }
.btn-dashboard-mini:active { transform: scale(0.98); }
.btn-dashboard-mini:disabled { opacity: 0.3; filter: grayscale(1); cursor: not-allowed; }

.btn-dashboard-mini.roll { background: #8b5cf6; color: white; }
.btn-dashboard-mini.buy { background: #10b981; color: white; }
.btn-dashboard-mini.skip { background: rgba(255,255,255,0.05); color: #94a3b8; border: 1px solid rgba(255,255,255,0.1); }
.btn-dashboard-mini.next { background: #10b981; color: white; }

.buy-text small { font-size: 0.6rem; color: #64748b; font-weight: 900; letter-spacing: 1px; }
.buy-text h3 { margin: 0; font-size: 1.2rem; color: #f1f5f9; text-transform: uppercase; font-weight: 950; }

.dash-left { display: flex; align-items: center; gap: 50px; }

.btn-dashboard {
    border: none; padding: 22px 55px; border-radius: 20px; font-weight: 950; 
    font-size: 1.3rem; cursor: pointer; transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    display: flex; align-items: center; gap: 15px;
}
.btn-dashboard:hover { transform: translateY(-5px) scale(1.02); filter: brightness(1.2); }
.btn-dashboard:active { transform: scale(0.98); }
.btn-dashboard:disabled { opacity: 0.3; filter: grayscale(1); cursor: not-allowed; }

.btn-dashboard.roll { background: #8b5cf6; color: white; box-shadow: 0 15px 35px rgba(139, 92, 246, 0.4); }
.btn-dashboard.buy { background: #10b981; color: white; box-shadow: 0 15px 35px rgba(16, 185, 129, 0.4); }
.btn-dashboard.skip { background: rgba(255,255,255,0.05); color: #94a3b8; border: 1px solid rgba(255,255,255,0.1); }

.buy-controls { display: flex; align-items: center; gap: 40px; }
.buy-text h3 { margin: 5px 0 0; font-size: 1.8rem; color: #f1f5f9; text-transform: uppercase; font-weight: 950; }
.buy-text small { color: #10b981; font-weight: 900; letter-spacing: 3px; font-size: 0.8rem; }
.buy-btns { display: flex; gap: 15px; }

.dash-right { display: flex; align-items: center; }
.stat-group label { display: block; font-size: 0.8rem; font-weight: 950; color: #64748b; letter-spacing: 3px; margin-bottom: 8px; }
.stat-group .val { font-size: 2.2rem; font-weight: 950; }
.stat-group .val.gold { color: #10b981; text-shadow: 0 0 20px rgba(16, 185, 129, 0.2); }

/* --- DICE 3D PHYSICS --- */
.dice-physics-container { display: flex; gap: 40px; justify-content: center; perspective: 1000px; margin-bottom: 60px; transform: translate(-18cqw, -12cqw) rotate(-45deg); }
.dice-physics-container.is-throwing { transform: translateY(-40px) scale(1.15); filter: drop-shadow(0 40px 30px rgba(0,0,0,0.3)); }

.die-cube { width: 60px; height: 60px; position: relative; transform-style: preserve-3d; transition: transform 0.8s cubic-bezier(0.17, 0.67, 0.3, 1.3); }
.cube-face { 
    position: absolute; width: 60px; height: 60px; background: white; border-radius: 12px;
    border: 2px solid #cbd5e1; display: flex; align-items: center; justify-content: center;
    box-shadow: inset 0 0 15px rgba(0,0,0,0.1); backface-visibility: hidden;
}

.die-cube.rolling { animation: cubeSpin 0.3s linear infinite; }
@keyframes cubeSpin { from { transform: rotateX(0deg) rotateY(0deg); } to { transform: rotateX(360deg) rotateY(360deg); } }

.front { transform: rotateY(0deg) translateZ(30px); }
.back { transform: rotateY(180deg) translateZ(30px); }
.right { transform: rotateY(90deg) translateZ(30px); }
.left { transform: rotateY(-90deg) translateZ(30px); }
.top { transform: rotateX(90deg) translateZ(30px); }
.bottom { transform: rotateX(-90deg) translateZ(30px); }

.face-1 { transform: rotateX(0deg) rotateY(0deg); }
.face-2 { transform: rotateX(90deg) rotateY(0deg); }
.face-3 { transform: rotateX(0deg) rotateY(-90deg); }
.face-4 { transform: rotateX(0deg) rotateY(90deg); }
.face-5 { transform: rotateX(-90deg) rotateY(0deg); }
.face-6 { transform: rotateX(180deg) rotateY(0deg); }

.pips { display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, 1fr); width: 45px; height: 45px; }
.pip { background: #1e293b; border-radius: 50%; width: 10px; height: 10px; align-self: center; justify-self: center; }

/* Pip Layouts */
.front .pip { grid-area: 2 / 2; }
.bottom .pip:nth-child(1) { grid-area: 1 / 1; } .bottom .pip:nth-child(2) { grid-area: 3 / 3; }
.right .pip:nth-child(1) { grid-area: 1 / 1; } .right .pip:nth-child(2) { grid-area: 2 / 2; } .right .pip:nth-child(3) { grid-area: 3 / 3; }
.left .pip:nth-child(1) { grid-area: 1 / 1; } .left .pip:nth-child(2) { grid-area: 1 / 3; } .left .pip:nth-child(3) { grid-area: 3 / 1; } .left .pip:nth-child(4) { grid-area: 3 / 3; }
.top .pip:nth-child(1) { grid-area: 1 / 1; } .top .pip:nth-child(2) { grid-area: 1 / 3; } .top .pip:nth-child(3) { grid-area: 2 / 2; } .top .pip:nth-child(4) { grid-area: 3 / 1; } .top .pip:nth-child(5) { grid-area: 3 / 3; }
.back .pip:nth-child(1) { grid-area: 1 / 1; } .back .pip:nth-child(2) { grid-area: 1 / 3; } .back .pip:nth-child(3) { grid-area: 2 / 1; } .back .pip:nth-child(4) { grid-area: 2 / 3; } .back .pip:nth-child(5) { grid-area: 3 / 1; } .back .pip:nth-child(6) { grid-area: 3 / 3; }

/* --- MODALS --- */
.modal-overlay { 
    position: fixed; inset: 0; z-index: 2000; background: rgba(0,0,0,0.85); 
    backdrop-filter: blur(12px); display: flex; align-items: center; justify-content: center; 
}
/* --- LUXE DEED CARD --- */
.title-deed-card { 
    width: 360px; background: #fff; border-radius: 20px; overflow: hidden; 
    box-shadow: 0 40px 100px rgba(0,0,0,0.6); animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.deed-header { padding: 25px; text-align: center; color: white; text-shadow: 0 2px 4px rgba(0,0,0,0.3); }
.deed-header h2 { margin: 5px 0 0; font-size: 1.5rem; text-transform: uppercase; font-weight: 950; letter-spacing: -0.5px; line-height: 1.1; }
.deed-header small { font-weight: 900; letter-spacing: 2px; opacity: 0.9; text-transform: uppercase; font-size: 0.7rem; }

.deed-content { padding: 25px; max-height: 450px; overflow-y: auto; }
.rent-schedule { margin-bottom: 20px; }
.rent-line { display: flex; justify-content: space-between; font-size: 0.95rem; margin-bottom: 8px; font-weight: 700; color: #334155; }
.rent-line.main { border-bottom: 2px solid #e2e8f0; padding-bottom: 15px; margin-bottom: 15px; font-size: 1.1rem; color: #1e293b; }
.rent-list { margin-bottom: 15px; }
.rent-line.hotel { color: #ef4444; border-top: 1px dashed #cbd5e1; padding-top: 15px; margin-top: 15px; font-weight: 950; }

.deed-footer-stats { background: #f8fafc; border-radius: 12px; padding: 15px; margin-bottom: 20px; border: 1px solid #e2e8f0; }
.stat-row { display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 800; color: #64748b; margin-bottom: 5px; }
.stat-row:last-child { margin-bottom: 0; }
.stat-row span:last-child { color: #1e293b; font-weight: 950; }

.special-deed { padding: 10px 0; text-align: center; font-style: italic; color: #64748b; font-size: 0.9rem; }
.deed-info-text { margin-top: 15px; font-size: 0.8rem; color: #64748b; line-height: 1.4; text-align: center; border-top: 1px solid #f1f5f9; padding-top: 15px; font-weight: 600; }
.rent-list.railroads .rent-line { margin-bottom: 12px; }

.deed-actions { display: grid; gap: 10px; }
.btn-manage { border: none; padding: 16px; border-radius: 12px; font-weight: 950; cursor: pointer; transition: 0.2s; font-size: 0.85rem; }
.btn-manage.build { background: #10b981; color: white; box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3); }
.btn-manage.mort { background: #64748b; color: white; }
.btn-manage.unmort { background: #3b82f6; color: white; }
.btn-close-deed { width: 100%; border: none; background: #f1f5f9; padding: 18px; font-weight: 950; cursor: pointer; font-family: inherit; color: #64748b; font-size: 0.9rem; }
.btn-close-deed:hover { background: #e2e8f0; color: #1e293b; }

/* Quit Modal Styles */
.quit-modal-card {
    width: 380px;
    background: #0f172a;
    border: 2px solid rgba(239, 68, 68, 0.4);
    border-radius: 30px;
    padding: 40px;
    text-align: center;
    box-shadow: 0 40px 100px rgba(0,0,0,0.8);
    color: white;
}
.quit-icon { font-size: 3rem; display: block; margin-bottom: 20px; filter: drop-shadow(0 0 15px rgba(239, 68, 68, 0.4)); }
.quit-header h2 { font-size: 1.8rem; font-weight: 950; margin-bottom: 10px; color: #f1f5f9; }
.quit-header p { color: #94a3b8; font-size: 0.9rem; line-height: 1.6; margin-bottom: 30px; }
.quit-actions { display: flex; flex-direction: column; gap: 12px; }
.btn-quit-confirm {
    padding: 18px;
    background: #ef4444;
    color: white;
    border: none;
    border-radius: 15px;
    font-weight: 950;
    font-size: 1rem;
    cursor: pointer;
    transition: 0.3s;
}
.btn-quit-confirm:hover { transform: translateY(-3px); box-shadow: 0 10px 25px rgba(239, 68, 68, 0.4); }
.btn-quit-cancel {
    padding: 18px;
    background: rgba(255,255,255,0.05);
    color: #94a3b8;
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 15px;
    font-weight: 950;
    cursor: pointer;
    transition: 0.3s;
}
.btn-quit-cancel:hover { background: rgba(255,255,255,0.1); color: white; }

.e-stack { display: flex; flex-direction: column; align-items: flex-start; }
.e-text { font-size: 1.4rem; font-weight: 950; letter-spacing: 2px; text-transform: uppercase; color: #fff; }
.e-subtext { font-size: 0.8rem; font-weight: 700; color: rgba(255,255,255,0.7); letter-spacing: 1px; margin-top: -2px; }

/* --- CENTER EVENT ANIMATIONS --- */
.center-event-node {
    position: absolute;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(-45deg);
}

/* Game Mobile Menu Redesign */
.mobile-nav-overlay {
    position: fixed; inset: 0; z-index: 5000;
    background: rgba(15, 23, 42, 0.85); backdrop-filter: blur(15px);
    display: flex; align-items: center; justify-content: center;
    padding: 20px;
}

.mobile-nav-panel {
    width: 100%; max-width: 450px;
    background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
    border: 2px solid rgba(255, 255, 255, 0.08);
    border-radius: 40px; padding: 40px;
    box-shadow: 0 40px 100px rgba(0,0,0,0.6);
}

.nav-header { 
    display: flex; align-items: center; gap: 20px; 
    margin-bottom: 40px; border: none; padding: 0;
}

.nav-game-logo {
    width: 65px; height: 65px; background: rgba(251, 191, 36, 0.1);
    border-radius: 20px; display: flex; align-items: center; justify-content: center;
}
.nav-logo-img { width: 45px; height: 45px; }

.nav-title-text h3 { font-size: 1.5rem; color: #fff; font-weight: 900; letter-spacing: 1px; margin: 0; }
.nav-title-text small { color: #10b981; font-weight: 900; font-size: 0.8rem; letter-spacing: 2px; }

.nav-actions { display: flex; flex-direction: column; gap: 20px; }

.nav-item {
    width: 100%; background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.07); border-radius: 24px;
    padding: 20px 25px; display: flex; align-items: center; gap: 20px;
    cursor: pointer; transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.nav-item:hover { background: rgba(255, 255, 255, 0.08); transform: scale(1.02); }
.nav-item.quit { background: rgba(239, 68, 68, 0.1); border-color: rgba(239, 68, 68, 0.2); }
.nav-item.quit:hover { background: rgba(239, 68, 68, 0.15); }

.n-icon { font-size: 2rem; }
.n-text { flex: 1; text-align: left; }
.n-text strong { display: block; color: #fff; font-size: 1.1rem; font-weight: 900; }
.n-text small { color: #94a3b8; font-size: 0.8rem; }
.n-arrow { color: rgba(255,255,255,0.2); font-weight: 300; }

/* Header Burger Style */
.header-burger-box { display: flex; align-items: center; justify-content: flex-end; }
.burger-btn-lux {
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
    width: 32px; height: 32px; border-radius: 8px;
    display: flex; flex-direction: column; justify-content: center; align-items: center;
    gap: 4px; cursor: pointer; padding: 0;
}
.burger-btn-lux span { width: 18px; height: 2px; background: white; border-radius: 2px; transition: 0.3s; }
.burger-btn-lux.is-active span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
.burger-btn-lux.is-active span:nth-child(2) { opacity: 0; }
.burger-btn-lux.is-active span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }

/* Setup Input Actions */
.input-with-action {
    display: flex;
    gap: 10px;
    width: 100%;
}

.input-with-action input { flex: 1; }

.btn-mini-action {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: white;
    width: 45px;
    border-radius: 12px;
    cursor: pointer;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
}

.btn-mini-action:hover {
    background: rgba(251, 191, 36, 0.2);
    border-color: #10b981;
    transform: scale(1.05);
}

/* Animations */
.nav-slide-enter-active, .nav-slide-leave-active { transition: opacity 0.3s ease; }
.nav-slide-enter-from, .nav-slide-leave-to { opacity: 0; }
.nav-slide-enter-active .mobile-nav-panel { animation: pop-in 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
.nav-slide-leave-active .mobile-nav-panel { animation: pop-in 0.3s reverse ease-in; }

@keyframes pop-in {
    0% { transform: scale(0.85); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
}

/* Animations */
.nav-slide-enter-active, .nav-slide-leave-active { transition: 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
.nav-slide-enter-from, .nav-slide-leave-to { transform: translateX(100%); opacity: 0; }

/* Active Rooms Interaction */
.active-rooms-list {
    margin-top: 25px;
    width: 100%;
}

.rooms-header {
    font-size: 0.65rem;
    font-weight: 950;
    color: #64748b;
    letter-spacing: 3px;
    margin-bottom: 15px;
    text-align: center;
    opacity: 0.7;
}

.rooms-scroll {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-height: 160px;
    overflow-y: auto;
    padding-right: 8px;
}

.room-item {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 14px;
    padding: 12px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.room-item:hover {
    background: rgba(16, 185, 129, 0.1);
    border-color: rgba(16, 185, 129, 0.4);
    transform: translateX(5px);
}

.room-id { color: #fff; font-weight: 900; font-size: 0.85rem; letter-spacing: 1px; }
.room-players { 
    color: #10b981; font-size: 0.75rem; font-weight: 900; 
    display: flex; align-items: center; gap: 6px; 
    background: rgba(16, 185, 129, 0.1);
    padding: 4px 10px;
    border-radius: 20px;
}

/* Approval UI Styles */
.guest-waiting-state { text-align: center; padding: 20px 0; }
.waiting-spinner {
    width: 40px; height: 40px; border: 3px solid rgba(16, 185, 129, 0.1);
    border-top-color: #10b981; border-radius: 50%; margin: 0 auto 20px;
    animation: spin 1s linear infinite;
}
.guest-waiting-state h3 { font-size: 1.1rem; color: #fff; letter-spacing: 2px; margin-bottom: 10px; }
.guest-waiting-state p { font-size: 0.9rem; color: #94a3b8; margin-bottom: 30px; }
.btn-cancel-request { 
    background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); 
    color: #f87171; padding: 10px 25px; border-radius: 12px; font-weight: 800; cursor: pointer;
}

.host-requests-box {
    background: rgba(16, 185, 129, 0.05); border: 1px solid rgba(16, 185, 129, 0.15);
    border-radius: 20px; padding: 15px; margin: 15px 0 25px;
}
.host-requests-box label { font-size: 0.6rem; font-weight: 950; color: #10b981; letter-spacing: 2px; }
.requests-list { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }
.request-item {
    background: rgba(15, 23, 42, 0.4); border-radius: 12px; padding: 10px 15px;
    display: flex; align-items: center; justify-content: space-between;
}
.req-name { font-weight: 800; color: #fff; font-size: 0.9rem; }
.req-btns { display: flex; gap: 8px; }
.req-btns button { 
    border: none; width: 32px; height: 32px; border-radius: 8px; 
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: 0.2s;
}
.btn-approve { background: rgba(16, 185, 129, 0.2); color: #fff; }
.btn-approve:hover { background: #10b981; }
.btn-reject { background: rgba(239, 68, 68, 0.2); color: #fff; }
.btn-reject:hover { background: #ef4444; }

.host-crown { margin-left: 8px; font-size: 0.8rem; }
.guest-ready-info { margin-top: 20px; font-size: 0.8rem; color: #64748b; font-weight: 800; letter-spacing: 1px; }

.event-glow {
    position: absolute;
    width: 250px;
    height: 120px;
    background: radial-gradient(circle, rgba(251, 191, 36, 0.4) 0%, transparent 70%);
    filter: blur(20px);
    animation: pulseGlow 1.5s infinite alternate;
}

.event-capsule {
    background: rgba(15, 23, 42, 0.9);
    backdrop-filter: blur(15px);
    border: 2px solid rgba(255, 255, 255, 0.1);
    padding: 15px 40px;
    border-radius: 100px;
    display: flex;
    align-items: center;
    gap: 20px;
    white-space: nowrap;
    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
    animation: elasticIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.e-icon { font-size: 2.5rem; }
.e-text { 
    font-size: 1.8rem; 
    font-weight: 950; 
    letter-spacing: 2px; 
    color: white;
    text-shadow: 0 2px 10px rgba(0,0,0,0.3);
}

/* Event Types Colors */
.double .event-glow { background: radial-gradient(circle, rgba(59, 130, 246, 0.5) 0%, transparent 70%); }
.double .event-capsule { border-color: #3b82f6; }
.rent .event-glow { background: radial-gradient(circle, rgba(239, 68, 68, 0.4) 0%, transparent 70%); }
.rent .event-capsule { border-color: #ef4444; }
.buy .event-glow { background: radial-gradient(circle, rgba(16, 185, 129, 0.5) 0%, transparent 70%); }
.buy .event-capsule { border-color: #10b981; }
.go .event-glow { background: radial-gradient(circle, rgba(251, 191, 36, 0.6) 0%, transparent 70%); }
.go .event-capsule { border-color: #10b981; }
.bankrupt .event-capsule { background: #ef4444; border-color: white; }

@keyframes pulseGlow {
    from { transform: scale(0.8); opacity: 0.4; }
    to { transform: scale(1.3); opacity: 0.8; }
}

@keyframes elasticIn {
    0% { transform: scale(0.4) translateY(50px); opacity: 0; }
    100% { transform: scale(1) translateY(0); opacity: 1; }
}

.event-pop-enter-active { animation: elasticIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
.event-pop-leave-active { transition: all 0.4s ease; opacity: 0; transform: translate(-50%, -50%) rotate(-45deg) scale(1.5); filter: blur(10px); }

/* --- CHANCE/CHEST FLIP CARD --- */
.card-flip-container {
    width: 360px;
    height: 360px;
    perspective: 1500px;
}
.card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    text-align: center;
    transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    transform-style: preserve-3d;
}
.card-flip-container.is-flipped .card-inner {
    transform: rotateY(180deg);
}
.card-face {
    position: absolute;
    width: 100%;
    height: 100%;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    border-radius: 35px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px;
    box-shadow: 0 40px 100px rgba(0,0,0,0.6);
}
.back-face {
    background: white;
    transform: rotateY(0deg);
    border: 8px solid #cbd5e1;
}
.back-face.chance { border-color: #f59e0b; background: #fffbeb; }
.back-face.chest { border-color: #3b82f6; background: #eff6ff; }

.card-back-design {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
}
.q-mark {
    font-size: 8rem;
    font-weight: 950;
    color: #cbd5e1;
}
.chance .q-mark { color: #10b981; }
.chest .q-mark { color: #60a5fa; }

.card-type-label {
    font-weight: 950;
    letter-spacing: 5px;
    font-size: 1.2rem;
    color: #64748b;
}

.front-face {
    background: white;
    transform: rotateY(180deg);
    border: 4px solid #f1f5f9;
}
.card-brand {
    border-bottom: 4px solid #10b981;
    padding-bottom: 10px;
    margin-bottom: 20px;
    font-weight: 950;
    letter-spacing: 2px;
    font-size: 0.9rem;
    color: #64748b;
}
.card-body p { font-size: 1.4rem; font-weight: 900; line-height: 1.4; color: #1e293b; margin: 20px 0; }
.btn-card-ok { width: 100%; padding: 18px; border: none; background: #1e293b; color: white; border-radius: 18px; font-weight: 950; cursor: pointer; font-size: 1rem; }

/* Grid Mapping */
.t-20, .t-21, .t-22, .t-23, .t-24, .t-25, .t-26, .t-27, .t-28, .t-29, .t-30 { grid-row: 1; }
.t-0, .t-1, .t-2, .t-3, .t-4, .t-5, .t-6, .t-7, .t-8, .t-9, .t-10 { grid-row: 11; }
.t-0 { grid-column: 11; } .t-10 { grid-column: 1; } .t-20 { grid-column: 1; } .t-30 { grid-column: 11; }
.t-1 { grid-column: 10; } .t-2 { grid-column: 9; } .t-3 { grid-column: 8; } .t-4 { grid-column: 7; } .t-5 { grid-column: 6; } .t-6 { grid-column: 5; } .t-7 { grid-column: 4; } .t-8 { grid-column: 3; } .t-9 { grid-column: 2; }
.t-21 { grid-column: 2; } .t-22 { grid-column: 3; } .t-23 { grid-column: 4; } .t-24 { grid-column: 5; } .t-25 { grid-column: 6; } .t-26 { grid-column: 7; } .t-27 { grid-column: 8; } .t-28 { grid-column: 9; } .t-29 { grid-column: 10; }
.t-11 { grid-column: 1; grid-row: 10; } .t-12 { grid-column: 1; grid-row: 9; } .t-13 { grid-column: 1; grid-row: 8; } .t-14 { grid-column: 1; grid-row: 7; } .t-15 { grid-column: 1; grid-row: 6; } .t-16 { grid-column: 1; grid-row: 5; } .t-17 { grid-column: 1; grid-row: 4; } .t-18 { grid-column: 1; grid-row: 3; } .t-19 { grid-column: 1; grid-row: 2; }
.t-31 { grid-column: 11; grid-row: 2; } .t-32 { grid-column: 11; grid-row: 3; } .t-33 { grid-column: 11; grid-row: 4; } .t-34 { grid-column: 11; grid-row: 5; } .t-35 { grid-column: 11; grid-row: 6; } .t-36 { grid-column: 11; grid-row: 7; } .t-37 { grid-column: 11; grid-row: 8; } .t-38 { grid-column: 11; grid-row: 9; } .t-39 { grid-column: 11; grid-row: 10; }

/* Transitions */
.dashboard-slide-enter-active, .dashboard-slide-leave-active { transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
.dashboard-slide-enter-from, .dashboard-slide-leave-to { opacity: 0; transform: translateY(100%); }
.pop-enter-active { animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }
@keyframes popIn { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }

/* Log Item Animation */
.log-item-enter-active { animation: log-slide-in 0.4s ease-out; }
@keyframes log-slide-in {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
}

.custom-scroll::-webkit-scrollbar { width: 6px; }
.custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }

/* --- NEW ASSETS STYLES --- */
.lemur-logo { width: 120px; height: auto; filter: drop-shadow(0 0 20px rgba(251, 191, 36, 0.4)); }
.logo-bounce { animation: bounce 2s infinite ease-in-out; }
@keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }

.brand-logo-container { position: relative; width: 120px; height: 120px; flex-shrink: 0; }
.flag-square { position: absolute; width: 60px; height: 40px; top: 0; right: -15px; border-radius: 4px; box-shadow: 0 4px 10px rgba(0,0,0,0.3); transform: rotate(10deg); z-index: 1; }
.lemur-logo-setup { width: 100%; height: 100%; position: relative; z-index: 2; filter: drop-shadow(0 10px 15px rgba(0,0,0,0.4)); object-fit: contain; }

.mini-lemur { width: 24px; height: 24px; margin-right: 8px; }
.round-flag { width: 18px; height: 18px; border-radius: 50%; object-fit: cover; border: 1.5px solid rgba(255,255,255,0.2); margin-right: 6px; }

.center-brand-logo { display: flex; align-items: center; justify-content: center; gap: 15px; }
.flag-inline-logo { width: 50px; height: 35px; border-radius: 4px; box-shadow: 0 5px 15px rgba(0,0,0,0.3); transition: 0.3s; }
.center-brand-logo:hover .flag-inline-logo { transform: scale(1.1) rotate(5deg); }

/* --- AUCTION / TRADE NON-BLOCKING PANEL --- */
.auction-overlay {
    position: fixed; inset: 0; z-index: 2000;
    pointer-events: none; /* Let clicks pass to the board */
    display: flex; align-items: center; justify-content: flex-start;
    padding-left: 3vw;
}

.auction-modal {
    pointer-events: auto; /* Catch clicks for the panel itself */
    width: 420px; background: rgba(15, 23, 42, 0.95); border-radius: 35px; padding: 30px;
    border: 2px solid rgba(255,255,255,0.1); box-shadow: 0 50px 100px rgba(0,0,0,0.8);
    backdrop-filter: blur(15px);
    text-align: center; color: white;
    max-height: 90vh; overflow-y: auto;
}
.auction-modal::-webkit-scrollbar { width: 5px; }
.auction-modal::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 5px; }

.auction-header { margin-bottom: 25px; }
.a-icon { font-size: 3rem; display: block; margin-bottom: 10px; }
.auction-header h2 { font-size: 1.6rem; font-weight: 950; margin-bottom: 5px; color: #10b981; }
.auction-header p { color: #94a3b8; font-size: 0.85rem; }

.props-selection-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 12px; margin: 20px 0; max-height: 250px; overflow-y: auto; padding: 10px;
}
.prop-bid-card {
    background: rgba(255,255,255,0.05); border-radius: 12px; height: 120px;
    display: flex; flex-direction: column; cursor: pointer; transition: 0.2s;
    border: 2px solid transparent; overflow: hidden;
}
.prop-bid-card:hover { transform: translateY(-5px); background: rgba(255,255,255,0.1); }
.prop-bid-card.selected { border-color: #10b981; background: rgba(16, 185, 129, 0.1); }
.prop-bid-card .p-color { height: 15px; width: 100%; }
.prop-bid-card .p-name { 
    padding: 10px; font-size: 0.75rem; font-weight: 800; 
    flex: 1; display: flex; align-items: center; justify-content: center;
}

.btn-cancel-auction {
    width: 100%; padding: 15px; background: transparent; border: 1px solid rgba(255,255,255,0.1);
    border-radius: 15px; color: #94a3b8; font-weight: 900; cursor: pointer; margin-top: 10px;
}

.auction-active-info {
    background: rgba(255,255,255,0.03); border-radius: 20px; padding: 20px; margin-bottom: 25px;
}
.offered-prop small { font-weight: 950; letter-spacing: 2px; color: #64748b; font-size: 0.7rem; }
.p-card-mini { display: flex; align-items: center; gap: 15px; justify-content: center; margin-top: 10px; font-weight: 950; font-size: 1.2rem; }
.p-card-mini .p-color { width: 30px; height: 30px; border-radius: 6px; }

.offers-list { text-align: left; }
.offers-list h3 { font-size: 0.8rem; letter-spacing: 2px; color: #ef4444; margin-bottom: 15px; }
.offer-row {
    background: rgba(255,255,255,0.05); border-radius: 15px; padding: 15px;
    display: flex; align-items: center; gap: 15px; margin-bottom: 10px;
}
.complex-offer { flex-wrap: wrap; text-align: left; }
.offered-items { display: flex; flex-direction: column; gap: 5px; flex: 1; }
.o-prop { font-size: 0.8rem; color: #94a3b8; display: flex; align-items: center; gap: 5px; }
.o-prop span, .o-money span { display: inline-flex; align-items: center; }
.o-money { color: #10b981; font-weight: 800; font-size: 0.9rem; display: flex; align-items: center; gap: 5px; }

.offerer-name { font-weight: 950; color: #f1f5f9; min-width: 80px; }
.offered-item { flex: 1; font-size: 0.85rem; color: #94a3b8; }
.btn-accept-offer {
    padding: 10px 15px; background: #10b981; border: none; border-radius: 10px;
    font-weight: 950; cursor: pointer; color: black; transition: 0.2s;
}

.complex-trade-builder {
    background: rgba(0,0,0,0.2); border-radius: 20px; padding: 15px; margin: 15px 0;
}
.trade-props-scroll { max-height: 250px; overflow-y: auto; }
.trade-money-input { margin: 15px 0; background: rgba(255,255,255,0.05); border-radius: 15px; padding: 15px; text-align: left;}
.trade-money-input label { display: block; font-size: 0.8rem; color: #94a3b8; margin-bottom: 10px; font-weight: 800; }
.money-stepper { display: flex; align-items: center; gap: 10px; }
.money-stepper button { width: 40px; height: 40px; border-radius: 10px; border: none; background: rgba(255,255,255,0.1); color: white; cursor: pointer; transition: 0.2s; font-weight: bold;}
.money-stepper button:hover { background: rgba(255,255,255,0.2); transform: scale(1.1); }
.money-stepper input { flex: 1; height: 40px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.1); background: transparent; color: #10b981; font-size: 1.2rem; font-weight: 950; text-align: center; }
.money-stepper input:focus { outline: none; border-color: #10b981; }

.btn-submit-offer {
    width: 100%; padding: 15px; background: #10b981; border: none; border-radius: 15px;
    font-weight: 950; font-size: 1rem; cursor: pointer; color: black; transition: transform 0.2s;
}
.btn-submit-offer:disabled { opacity: 0.5; cursor: not-allowed; transform: none; background: #475569; color: #94a3b8; }
.btn-submit-offer:not(:disabled):hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(251, 191, 36, 0.2); }

.debt-overlay { z-index: 9999; }
.debt-prop-card { height: auto !important; min-height: 100px; }
.debt-prop-actions { padding: 5px; display: flex; flex-direction: column; gap: 3px; }
.debt-action-btn { 
    padding: 4px 6px; border: none; border-radius: 6px; font-size: 0.65rem; 
    font-weight: 800; cursor: pointer; transition: 0.2s; 
}
.debt-action-btn.mortgage { background: #3b82f6; color: white; }
.debt-action-btn.mortgage:hover { background: #2563eb; }
.debt-action-btn.sell { background: #f59e0b; color: black; }
.debt-action-btn.sell:hover { background: #d97706; }
.debt-badge { font-size: 0.55rem; color: #ef4444; font-weight: 900; letter-spacing: 1px; text-align: center; }

.waiting-txt { margin-top: 20px; font-style: italic; color: #10b981; font-weight: 800; font-size: 0.9rem; }
.no-offers { text-align: center; padding: 20px; color: #64748b; font-style: italic; }

.waiting { padding: 40px; }
.loader-ring { 
    width: 40px; height: 40px; border: 4px solid rgba(255,255,255,0.1);
    border-top-color: #ef4444; border-radius: 50%; margin: 0 auto 20px;
    animation: spin 1s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* --- RESPONSIVE MEDIA QUERIES --- */

.buy-actions-group { display: flex; gap: 15px; flex-wrap: wrap; }
.btn-dashboard-mini.card-jail { background: #3b82f6; color: white; }
.btn-dashboard-mini.trade-btn { background: linear-gradient(135deg, #8b5cf6, #6d28d9); color: white; }
.mobile-hide { display: block; }

/* TABLET (up to 1024px) */
@media (max-width: 1024px) {
    .game-interface-new {
        flex-direction: column;
        overflow-y: auto;
        display: flex;
        width: 100%;
    }
    .side-panel-new, .game-main-content {
        display: contents; /* Allow reordering children globally across containers */
    }
    .status-header {
        order: 1;
        margin: 8px 10px; /* Vertical margin and horizontal safety margin */
        padding: 4px 10px;
        height: 35px;
        width: auto; /* Allow it to respect margins within flex column */
    }
    .board-viewport {
        order: 2;
        min-height: auto;
        height: auto;
        padding: 5px;
        flex: 1;
    }
    .board-2d-container {
        width: 92vw;
        height: 92vw;
        margin: 0 auto;
    }
    .dashboard-panel-new {
        order: 3;
        padding: 12px;
        background: rgba(15, 23, 42, 0.98);
        border-top: 1px solid rgba(255,255,255,0.1);
        justify-content: center;
        min-height: 85px;
    }
    .dash-left {
        width: 100%;
        justify-content: center;
        gap: 12px;
        flex-direction: column;
    }
    .btn-dashboard-mini {
        width: 100%;
        height: 52px;
        font-size: 1.05rem;
        justify-content: center;
        border-radius: 14px;
    }
    .buy-controls {
        flex-direction: column;
        width: 100%;
        gap: 12px;
        align-items: center;
    }
    .buy-actions-group {
        width: 100%;
        display: flex;
        gap: 10px;
    }
    .buy-actions-group .btn-dashboard-mini {
        flex: 1;
        font-size: 0.9rem;
    }
    .mobile-hide { display: none !important; }
    .mobile-room-hide { display: none !important; }
    
    .players-vertical-list {
        order: 4;
        flex-direction: row;
        overflow-x: auto;
        overflow-y: hidden;
        max-height: none;
        padding: 5px 10px;
        background: rgba(255,255,255,0.02);
        margin: 0;
        border-bottom: 1px solid rgba(255,255,255,0.05);
        gap: 8px;
    }
    .player-card-luxe {
        min-width: 120px;
        padding: 4px 8px;
        border-radius: 10px;
    }
    .p-card-avatar { width: 24px; height: 24px; font-size: 0.7rem; border-radius: 6px; }
    .p-card-top .name { font-size: 0.7rem; }
    .p-card-money { font-size: 0.8rem; }
    .quick-props {
        order: 5;
        padding: 5px 15px;
        display: block !important;
    }
    .quick-props h3 { display: none; }
    .props-grid {
        display: flex;
        flex-direction: row;
        gap: 8px;
        overflow-x: auto;
        padding-bottom: 5px;
    }
    .prop-mini-tile {
        min-width: 42px;
        width: 42px;
        height: 55px;
        border-radius: 4px;
        padding: 0;
    }
    .mini-deed-color { height: 12px; border-bottom-width: 1px; }
    .mini-deed-name { display: flex; padding: 2px; line-height: 1; }
    .mini-deed-name.single-word { font-size: clamp(0.25rem, 16cqi, 0.55rem); }
    .mini-deed-name.multi-word { font-size: clamp(0.22rem, 14cqi, 0.5rem); }
    .mini-deed-mobile-initials { display: none; }
    .mini-h-count {
        font-size: 0.45rem;
        width: 11px;
        height: 11px;
        bottom: 1px;
        right: 1px;
    }
    .btn-toggle-info-mobile {
        order: 6;
        display: block;
        margin: 5px 15px;
        width: auto;
        padding: 10px;
        font-size: 0.75rem;
    }
    .sidebar-logs-container {
        order: 7;
        padding: 0 15px;
    }
    .btn-quit-game {
        order: 8;
        margin: 10px 15px;
        width: auto;
    }
    .mobile-hidden {
        display: none !important;
    }
    .player-card-luxe {
        min-width: 180px;
    }
    .board-2d-container {
        max-height: none;
        width: 100%;
        max-width: 800px;
        margin: 0 auto;
    }
    .dash-left {
        gap: 20px;
        flex-wrap: wrap;
    }
    .dashboard-panel-new {
        order: 3; padding: 12px; background: rgba(15, 23, 42, 0.98); border-top: 1px solid rgba(255,255,255,0.1); justify-content: center; min-height: 85px;
    }
    .dash-left { width: 100%; justify-content: center; gap: 12px; flex-direction: column; }
    .btn-dashboard-mini { width: 100%; height: 52px; font-size: 1.05rem; justify-content: center; border-radius: 14px; }
    .buy-controls { flex-direction: column; width: 100%; gap: 12px; align-items: center; }
    .buy-actions-group { width: 100%; display: flex; gap: 10px; }
    .buy-actions-group .btn-dashboard-mini { flex: 1; font-size: 0.9rem; }

    /* Scaling refinements for mobile/tablet feel */
    .board-2d { border-width: 2px; border-radius: 6px; }
    .tile-special-icon { font-size: 0.6rem; overflow: hidden; }
    .tile-left .tile-special-icon, .tile-right .tile-special-icon { font-size: 0.45rem; }
    .utility-container { padding: 1px; }
    .tile-2d-content { padding: 1px; }
    .t-name.single-word { font-size: clamp(0.22rem, 14cqi, 0.5rem); }
    .t-name.multi-word { font-size: clamp(0.2rem, 12cqi, 0.45rem); }
    .t-price { font-size: clamp(0.18rem, 10cqi, 0.4rem); margin-top: 0; }
    
    .tile-left .tile-2d-content, .tile-right .tile-2d-content { padding: 0; }
    .tile-left .t-name.single-word, .tile-right .t-name.single-word { font-size: clamp(0.15rem, 12cqi, 0.45rem); }
    .tile-left .t-name.multi-word, .tile-right .t-name.multi-word { font-size: clamp(0.13rem, 10cqi, 0.4rem); }
    .tile-left .t-price, .tile-right .t-price { font-size: clamp(0.12rem, 8cqi, 0.35rem); }
    .token-2d { width: 12px; height: 12px; border-width: 1px; }
    .token-inner { font-size: 0.35rem; }
    .house-container { font-size: 0.35rem; gap: 1px; }

    .center-brand-logo { font-size: clamp(0.7rem, 3vw, 1.2rem); gap: 4px; }
    .flag-inline-logo { width: 20px; height: 14px; border-width: 1px; }
    .center-edition-tag { font-size: 0.45rem; padding-top: 2px; border-top-width: 1px; letter-spacing: 4px; }
    
    .dice-physics-container { gap: 6px; transform: translate(-12cqw, -8cqw) rotate(-45deg); }
    .die-cube, .cube-face { width: 20px; height: 20px; border-width: 1px; border-radius: 4px; }
    .front { transform: rotateY(0deg) translateZ(10px); }
    .back { transform: rotateY(180deg) translateZ(10px); }
    .right { transform: rotateY(90deg) translateZ(10px); }
    .left { transform: rotateY(-90deg) translateZ(10px); }
    .top { transform: rotateX(90deg) translateZ(10px); }
    .bottom { transform: rotateX(-90deg) translateZ(10px); }
    .pips { width: 14px; height: 14px; }
    .pip { width: 3px; height: 3px; }

    .stat-group .val { font-size: 1.2rem; }
    .stat-group label { font-size: 0.6rem; margin-bottom: 4px; }
    
    .game-card-modal, .title-deed-card { width: 95%; max-width: 280px; padding: 15px; }
    .card-body p { font-size: 0.85rem; margin: 10px 0; }
    .deed-header { padding: 15px; }
    .deed-header h2 { font-size: 1.2rem; }
    .deed-header small { font-size: 0.65rem; }
    .deed-content { padding: 15px; font-size: clamp(0.8rem, 3cqw, 0.9rem); max-height: 250px; overflow-y: auto; }
    .rent-line { font-size: clamp(0.75rem, 2.8cqw, 0.85rem); }
    .rent-line.main { font-size: clamp(0.9rem, 3.5cqw, 1.1rem); }
    .btn-manage { padding: 12px; font-size: 0.8rem; }
    .btn-close-deed { padding: 14px; font-size: 0.85rem; }
    .mini-deed-name { font-size: 0.65rem; }
    
    .mini-deed-name { font-size: 0.65rem; }
    
    .btn-quit-dash { width: 42px; height: 42px; right: 10px; top: 10px; }

    .auction-overlay {
        background: transparent;
        pointer-events: none;
        align-items: flex-end;
        justify-content: center;
        padding: 0;
    }
    .auction-modal { 
        pointer-events: auto;
        width: 100vw; 
        max-height: 55vh;
        border-radius: 35px 35px 0 0; 
        padding: 25px 20px 40px; 
        border-bottom: none;
        box-shadow: 0 -20px 50px rgba(0,0,0,0.9);
    }
    .prop-bid-card { min-width: 80px; height: 100px; }
    .p-name { font-size: 0.6rem; }

    .card-flip-container {
        width: 300px;
        height: 300px;
    }
    .card-face { padding: 20px; }
    .q-mark { font-size: 5rem; }
    .card-body p { font-size: 1.1rem; }
}

/* SMALL MOBILE (up to 480px) */
@media (max-width: 480px) {
    .board-viewport { padding: 2px; }
    .player-card-luxe { min-width: 110px; padding: 4px 6px; gap: 6px; border-radius: 10px; }
    .p-card-avatar { width: 22px; height: 22px; font-size: 0.7rem; border-width: 1px; border-radius: 6px; }
    .p-card-top .name { font-size: 0.65rem; }
    .p-card-money { font-size: 0.75rem; }
    .dash-left { flex-direction: column; align-items: stretch; }
    .buy-controls { flex-direction: column; align-items: stretch; width: 100%; }
    .buy-btns { width: 100%; display: flex; justify-content: space-between; }
    .buy-btns .btn-dashboard-mini { flex: 1; justify-content: center; }
    
    .jail-status { text-align: center; }
}

/* --- ANIMATIONS --- */
.animation-overlay {
    position: fixed; inset: 0; pointer-events: none; z-index: 9999;
}
.floating-note {
    position: absolute;
    font-weight: 950;
    font-size: 1.5rem;
    text-shadow: 0 0 10px rgba(0,0,0,0.5);
    white-space: nowrap;
    transform: translate(-50%, -50%);
    z-index: 10000;
}

@media (max-width: 768px) {
    .floating-note { font-size: 1.2rem; }
}

</style>
