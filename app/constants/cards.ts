export interface GameCard {
    text: string
    action: (state: any) => void
}

export const CHANCE_CARDS: GameCard[] = [
    { text: "Avancez jusqu'à la case DÉPART.", action: (s) => { s.players[s.currentPlayerIndex].position = 0; s.players[s.currentPlayerIndex].money += 200 } },
    { text: "Avancez jusqu'à l'Avenue de l'Indépendance.", action: (s) => { s.players[s.currentPlayerIndex].position = 39 } },
    { 
        text: "Avancez jusqu'à Toliara. Si vous passez par DÉPART, recevez 200 Ar.", 
        action: (s) => {
            const p = s.players[s.currentPlayerIndex];
            if (p.position > 24) p.money += 200;
            p.position = 24;
        } 
    },
    { 
        text: "Avancez à la Gare la plus proche. Si vous passez par DÉPART, recevez 200 Ar.", 
        action: (s) => {
            const p = s.players[s.currentPlayerIndex];
            const rrRows = [5, 15, 25, 35];
            const target = rrRows.find(pos => pos > p.position) ?? 5;
            if (p.position > target) p.money += 200;
            p.position = target;
        } 
    },
    { 
        text: "Avancez au Service Public le plus proche.", 
        action: (s) => {
            const p = s.players[s.currentPlayerIndex];
            const utils = [12, 28];
            const target = utils.find(pos => pos > p.position) ?? 12;
            if (p.position > target) p.money += 200;
            p.position = target;
        } 
    },
    { text: "La Banque vous verse un dividende de 50 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 50 } },
    { text: "Vous êtes libéré de prison ! La chance vous sourit. Recevez 50 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 50 } },
    { 
        text: "Reculez de trois cases.", 
        action: (s) => {
            const p = s.players[s.currentPlayerIndex];
            p.position = (p.position - 3 + 40) % 40;
        } 
    },
    { text: "Allez directement en prison. Ne passez pas par DÉPART.", action: (s) => { s.goToJail(s.players[s.currentPlayerIndex]) } },
    { 
        text: "Faites des réparations dans toutes vos maisons. Payez 25 Ar par maison et 100 Ar par hôtel.", 
        action: (s) => {
            const p = s.players[s.currentPlayerIndex];
            let total = 0;
            s.board.forEach((t: any) => {
                if (t.ownerId === p.id && t.houses) {
                    total += t.houses === 5 ? 100 : t.houses * 25;
                }
            });
            p.money -= total;
        } 
    },
    { text: "Amende pour excès de vitesse en Pousse-Pousse : 15 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money -= 15 } },
    { 
        text: "Rendez-vous à la Gare de Soarano. Si vous passez par DÉPART, recevez 200 Ar.", 
        action: (s) => {
            const p = s.players[s.currentPlayerIndex];
            if (p.position > 5) p.money += 200;
            p.position = 5;
        } 
    },
    { text: "Rendez-vous à l'Allée des Baobabs (Case 3).", action: (s) => { s.players[s.currentPlayerIndex].position = 3 } },
    { 
        text: "Vous êtes nommé Président du Conseil. Payez 50 Ar à chaque joueur.", 
        action: (s) => {
            const me = s.players[s.currentPlayerIndex];
            s.players.forEach((p: any) => {
                if (p.id !== me.id && !p.isBankrupt) {
                    me.money -= 50;
                    p.money += 50;
                }
            });
        } 
    },
    { text: "Votre prêt immobilier arrive à échéance. Recevez 150 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 150 } },
    { text: "Vous avez gagné le concours de mots croisés du dimanche. Recevez 100 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 100 } },
    { text: "Vous êtes libéré de prison ! Conservez cette carte jusqu'à ce que vous en ayez besoin.", action: (s) => { s.players[s.currentPlayerIndex].jailCards++ } },
]

export const CHEST_CARDS: GameCard[] = [
    { text: "Avancez jusqu'à la case DÉPART.", action: (s) => { s.players[s.currentPlayerIndex].position = 0; s.players[s.currentPlayerIndex].money += 200 } },
    { text: "Erreur de la JIRAMA en votre faveur. Recevez 200 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 200 } },
    { text: "Note du Médecin. Payez 50 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money -= 50 } },
    { text: "La vente de votre stock de vanille vous rapporte 50 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 50 } },
    { text: "Libéré de prison ! Vous avez payé votre caution. Recevez 50 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 50 } },
    { text: "Allez directement en prison. Ne passez pas par DÉPART.", action: (s) => { s.goToJail(s.players[s.currentPlayerIndex]) } },
    { 
        text: "Grand Gala de Charité au Palais de la Reine. Recevez 50 Ar de chaque joueur.", 
        action: (s) => {
            const me = s.players[s.currentPlayerIndex];
            s.players.forEach((p: any) => {
                if (p.id !== me.id && !p.isBankrupt) {
                    p.money -= 50;
                    me.money += 50;
                }
            });
        } 
    },
    { text: "Votre Plan d'Épargne Logement arrive à échéance. Recevez 100 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 100 } },
    { text: "Remboursement d'impôts sur le riz. Recevez 20 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 20 } },
    { 
        text: "C'est votre Anniversaire ! Chaque joueur vous donne 10 Ar.", 
        action: (s) => {
            const me = s.players[s.currentPlayerIndex];
            s.players.forEach((p: any) => {
                if (p.id !== me.id && !p.isBankrupt) {
                    p.money -= 10;
                    me.money += 10;
                }
            });
        } 
    },
    { text: "Votre Assurance Vie arrive à échéance. Recevez 100 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 100 } },
    { text: "Frais d'hospitalisation (Fossa mordu). Payez 100 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money -= 100 } },
    { text: "Frais de scolarité. Payez 150 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money -= 150 } },
    { text: "Recevez une commission de consultant en tourisme : 25 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 25 } },
    { 
        text: "Vous êtes imposé pour les réparations de voirie. 40 Ar par maison, 115 Ar par hôtel.", 
        action: (s) => {
            const p = s.players[s.currentPlayerIndex];
            let total = 0;
            s.board.forEach((t: any) => {
                if (t.ownerId === p.id && t.houses) {
                    total += t.houses === 5 ? 115 : t.houses * 40;
                }
            });
            p.money -= total;
        } 
    },
    { text: "Vous avez gagné le second prix du concours Laka. Recevez 10 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 10 } },
    { text: "Vous héritez d'un terrain à l'Isalo. Recevez 100 Ar.", action: (s) => { s.players[s.currentPlayerIndex].money += 100 } },
    { text: "Vous êtes libéré de prison ! Conservez cette carte jusqu'à ce que vous en ayez besoin.", action: (s) => { s.players[s.currentPlayerIndex].jailCards++ } },
]
