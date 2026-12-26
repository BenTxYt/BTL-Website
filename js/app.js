```javascript
// ========================================
// BTL WEBSITE - APP.JS
// Version 1.0.3
// ELO TIER SYSTEM
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // SPIELER-DATEN
    // ========================================

    const players = [
        { name: "BTL Spieler", elo: 1000 },
        { name: "Spieler 2", elo: 850 },
        { name: "Spieler 3", elo: 700 }
    ];

    // ========================================
    // TIER-SYSTEM
    // ========================================

    const tiers = [
        { name: "LT5", elo: 0 },
        { name: "HT5", elo: 125 },
        { name: "LT4", elo: 250 },
        { name: "HT4", elo: 400 },
        { name: "LT3", elo: 500 },
        { name: "HT3", elo: 550 },
        { name: "LT2", elo: 625 },
        { name: "HT2", elo: 700 },
        { name: "LT1", elo: 850 },
        { name: "HT1", elo: 1000 }
    ];

    // ========================================
    // ELO ZUM TIER
    // ========================================

    function getTier(elo) {
        let currentTier = tiers[0];

        for (const tier of tiers) {
            if (elo >= tier.elo) {
                currentTier = tier;
            }
        }

        return currentTier.name;
    }

    // ========================================
    // RANKINGS
    // ========================================

    const rankingList = document.getElementById("rankingList");

    if (rankingList) {
        const sortedPlayers = [...players].sort((a, b) => b.elo - a.elo);

        rankingList.innerHTML = sortedPlayers.map((player, index) => `
            <div class="ranking-row">
                <span class="ranking-position">${index + 1}</span>

                <div class="ranking-player">
                    <span class="player-name">${player.name}</span>
                    <span class="tier-badge">${getTier(player.elo)}</span>
                </div>

                <span class="player-elo">${player.elo} ELO</span>
            </div>
        `).join("");
    }

    // ========================================
    // TIER-SYSTEM MIT ELO-GRENZEN
    // ========================================

    const tierList = document.getElementById("tierList");

    if (tierList) {
        tierList.innerHTML = tiers.map(tier => `
            <div class="tier-item">
                <span class="tier-badge">${tier.name}</span>
                <span class="tier-elo">${tier.elo === 1000 ? "1000+ ELO" : tier.elo + " ELO"}</span>
            </div>
        `).join("");
    }

    // ========================================
    // SPIELERSUCHE
    // ========================================

    const playerSearch = document.getElementById("playerSearch");
    const playerResults = document.getElementById("playerResults");

    if (playerSearch && playerResults) {

        function searchPlayers() {
            const search = playerSearch.value.trim().toLowerCase();

            const results = players.filter(player =>
                player.name.toLowerCase().includes(search)
            );

            if (results.length === 0) {
                playerResults.innerHTML = `
                    <div class="player-result">
                        Kein Spieler gefunden.
                    </div>
                `;
                return;
            }

            playerResults.innerHTML = results.map(player => `
                <div class="player-result">
                    <span class="player-name">${player.name}</span>
                    <span class="tier-badge">${getTier(player.elo)}</span>
                    <span class="player-elo">${player.elo} ELO</span>
                </div>
            `).join("");
        }

        playerSearch.addEventListener("input", searchPlayers);

        searchPlayers();
    }

});
```
