export interface GameCard {
    text: string
    action: (state: any) => void
}

export const CHANCE_CARDS: GameCard[] = [
    { text: "Vous avez gagné un concours de danse avec le Roi Julien ! Recevez 50 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 50 } },
    { text: "Le Roi Julien exige une taxe pour sa fête. Payez 20 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money -= 20 } },
    { text: "Une tempête tropicale vous pousse vers la case DÉPART.", action: (s) => { s.players[s.currentPlayerIndex].position = 0; s.players[s.currentPlayerIndex].money += 200 } },
    { text: "Vous trouvez une cargaison de vanille oubliée ! Recevez 150 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 150 } },
    { text: "Allez directement en prison sans passer par la case DÉPART.", action: (s) => { s.players[s.currentPlayerIndex].position = 10 } },
    { text: "Excès de vitesse en pousse-pousse ! Payez 15 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money -= 15 } },
    {
        text: "Visite touristique à l'Allée des Baobabs. Avancez jusqu'à la case 3.", action: (s) => {
            const p = s.players[s.currentPlayerIndex];
            if (p.position > 3) p.money += 200;
            p.position = 3;
        }
    },
]

export const CHEST_CARDS: GameCard[] = [
    { text: "Héritage d'un vieux pirate malgache ! Recevez 100 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 100 } },
    { text: "Erreur de la Jirama en votre faveur. Recevez 200 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 200 } },
    { text: "Frais d'hôpital (après avoir caressé un fossa). Payez 100 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money -= 100 } },
    { text: "Vente de sculptures artisanales en bois de rose. Recevez 50 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 50 } },
    {
        text: "C'est votre anniversaire ! Chaque joueur vous donne 10 Ar.", action: (s) => {
            const me = s.players[s.currentPlayerIndex];
            s.players.forEach((p: any, idx: number) => {
                if (idx !== s.currentPlayerIndex) {
                    p.money -= 10;
                    me.money += 10;
                }
            });
        }
    },
    { text: "Remboursement d'impôts sur le riz. Recevez 20 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 20 } },
]
