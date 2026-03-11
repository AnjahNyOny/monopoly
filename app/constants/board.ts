export interface Tile {
    id: string
    name: string
    type: 'property' | 'go' | 'tax' | 'chance' | 'chest' | 'jail' | 'auction' | 'go-to-jail' | 'utility' | 'railroad'
    price?: number
    rent?: number[]
    color?: string
    ownerId?: string | null
    description?: string
    houses?: number
    housePrice?: number
    isMortgaged?: boolean
    mortgageValue?: number
}

export const MADAGASCAR_BOARD: Tile[] = [
    { id: '0', name: 'DÉPART', type: 'go', description: 'Recevez 200 AR' },
    { id: '1', name: 'Tsingy de Bemaraha', type: 'property', price: 60, rent: [2, 10, 30, 90, 160, 250], color: '#8B4513', housePrice: 50, houses: 0, mortgageValue: 30 },
    { id: '2', name: 'Trésor de Pirate', type: 'chest' },
    { id: '3', name: 'Allée des Baobabs', type: 'property', price: 60, rent: [4, 20, 60, 180, 320, 450], color: '#8B4513', housePrice: 50, houses: 0, mortgageValue: 30 },
    { id: '4', name: 'Taxe Royale', type: 'tax', price: 200 },
    { id: '5', name: 'Gare de Soarano', type: 'railroad', price: 200, rent: [25, 50, 100, 200], mortgageValue: 100 },
    { id: '6', name: 'Nosy Be', type: 'property', price: 100, rent: [6, 30, 90, 270, 400, 550], color: '#87CEEB', housePrice: 50, houses: 0, mortgageValue: 50 },
    { id: '7', name: 'Chance', type: 'chance' },
    { id: '8', name: 'Nosy Komba', type: 'property', price: 100, rent: [6, 30, 90, 270, 400, 550], color: '#87CEEB', housePrice: 50, houses: 0, mortgageValue: 50 },
    { id: '9', name: 'Nosy Iranja', type: 'property', price: 120, rent: [8, 40, 100, 300, 450, 600], color: '#87CEEB', housePrice: 50, houses: 0, mortgageValue: 60 },
    { id: '10', name: 'Prison (Simple visite)', type: 'jail' },
    { id: '11', name: 'Parc d\'Andasibe', type: 'property', price: 140, rent: [10, 50, 150, 450, 625, 750], color: '#FF69B4', housePrice: 100, houses: 0, mortgageValue: 70 },
    { id: '12', name: 'JIRAMA Electricity', type: 'utility', price: 150, mortgageValue: 75 },
    { id: '13', name: 'Parc de l\'Isalo', type: 'property', price: 140, rent: [10, 50, 150, 450, 625, 750], color: '#FF69B4', housePrice: 100, houses: 0, mortgageValue: 70 },
    { id: '14', name: 'Parc de Ranomafana', type: 'property', price: 160, rent: [12, 60, 180, 500, 700, 900], color: '#FF69B4', housePrice: 100, houses: 0, mortgageValue: 80 },
    { id: '15', name: 'FCE Fianarantsoa', type: 'railroad', price: 200, rent: [25, 50, 100, 200], mortgageValue: 100 },
    { id: '16', name: 'Antsirabe', type: 'property', price: 180, rent: [14, 70, 200, 550, 750, 950], color: '#FFA500', housePrice: 100, houses: 0, mortgageValue: 90 },
    { id: '17', name: 'Trésor de Pirate', type: 'chest' },
    { id: '18', name: 'Ambositra', type: 'property', price: 180, rent: [14, 70, 200, 550, 750, 950], color: '#FFA500', housePrice: 100, houses: 0, mortgageValue: 90 },
    { id: '19', name: 'Fianarantsoa', type: 'property', price: 200, rent: [16, 80, 220, 600, 800, 1000], color: '#FFA500', housePrice: 100, houses: 0, mortgageValue: 100 },
    { id: '20', name: 'MARCHÉ AUX ENCHÈRES', type: 'auction', description: 'Échangez vos propriétés avec les autres joueurs.' },
    { id: '21', name: 'Toamasina', type: 'property', price: 220, rent: [18, 90, 250, 700, 875, 1050], color: '#FF0000', housePrice: 150, houses: 0, mortgageValue: 110 },
    { id: '22', name: 'Chance', type: 'chance' },
    { id: '23', name: 'Mahajanga', type: 'property', price: 220, rent: [18, 90, 250, 700, 875, 1050], color: '#FF0000', housePrice: 150, houses: 0, mortgageValue: 110 },
    { id: '24', name: 'Toliara', type: 'property', price: 240, rent: [20, 100, 300, 750, 925, 1100], color: '#FF0000', housePrice: 150, houses: 0, mortgageValue: 120 },
    { id: '25', name: 'Port de Toamasina', type: 'railroad', price: 200, rent: [25, 50, 100, 200], mortgageValue: 100 },
    { id: '26', name: 'Sainte Marie', type: 'property', price: 260, rent: [22, 110, 330, 800, 975, 1150], color: '#FFFF00', housePrice: 150, houses: 0, mortgageValue: 130 },
    { id: '27', name: 'Diego Suarez', type: 'property', price: 260, rent: [22, 110, 330, 800, 975, 1150], color: '#FFFF00', housePrice: 150, houses: 0, mortgageValue: 130 },
    { id: '28', name: 'JIRAMA Water', type: 'utility', price: 150, mortgageValue: 75 },
    { id: '29', name: 'Antsiranana', type: 'property', price: 280, rent: [24, 120, 360, 850, 1025, 1200], color: '#FFFF00', housePrice: 150, houses: 0, mortgageValue: 140 },
    { id: '30', name: 'Allez en Prison !', type: 'go-to-jail' },
    { id: '31', name: 'Ambohimanga', type: 'property', price: 300, rent: [26, 130, 390, 900, 1100, 1275], color: '#008000', housePrice: 200, houses: 0, mortgageValue: 150 },
    { id: '32', name: 'Palais de la Reine', type: 'property', price: 300, rent: [26, 130, 390, 900, 1100, 1275], color: '#008000', housePrice: 200, houses: 0, mortgageValue: 150 },
    { id: '33', name: 'Trésor de Pirate', type: 'chest' },
    { id: '34', name: 'Ivato International', type: 'property', price: 320, rent: [28, 150, 450, 1000, 1200, 1400], color: '#008000', housePrice: 200, houses: 0, mortgageValue: 160 },
    { id: '35', name: 'Canal de Pangalanes', type: 'railroad', price: 200, rent: [25, 50, 100, 200], mortgageValue: 100 },
    { id: '36', name: 'Chance', type: 'chance' },
    { id: '37', name: 'Anosy', type: 'property', price: 350, rent: [35, 175, 500, 1100, 1300, 1500], color: '#00008B', housePrice: 200, houses: 0, mortgageValue: 175 },
    { id: '38', name: 'Taxe de Luxe', type: 'tax', price: 100 },
    { id: '39', name: 'Avenue de l\'Indépendance', type: 'property', price: 400, rent: [50, 200, 600, 1400, 1700, 2000], color: '#00008B', housePrice: 200, houses: 0, mortgageValue: 200 },
]
