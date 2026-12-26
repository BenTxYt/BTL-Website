```javascript
document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // BTL WEBSITE - APP.JS
    // Version 1.0.1
    // ========================================

    // Spieler-Daten
    const players = [
        { name: "BTL Spieler", tier: "HT1" },
        { name: "Spieler 2", tier: "LT1" },
        { name: "Spieler 3", tier: "HT2" }
    ];

    // ========================================
    // RANKINGS
    // ========================================

    const rankingList = document.getElementById("rankingList");

    if (rankingList) {
        rankingList.innerHTML = players.map((player, index) => `
            <div class="ranking-row">
                <span>${index + 1}</span>
                <span>${player.name}</span>
                <span>${player.tier}</span>
            </div>
        `).join("");
    }

    // ========================================
    // TIER-SYSTEM
    // ========================================

    const tierList = document.getElementById("tierList");

    if (tierList) {
        const tiers = [
            ["HT1", "High Tier 1"],
            ["LT1", "Low Tier 1"],
            ["HT2", "High Tier 2"],
            ["LT2", "Low Tier 2"],
            ["HT3", "High Tier 3"],
            ["LT3", "Low Tier 3"],
            ["HT4", "High Tier 4"],
            ["LT4", "Low Tier 4"],
            ["HT5", "High Tier 5"],
            ["LT5", "Low Tier 5"]
        ];

        tierList.innerHTML = tiers.map(tier => `
            <div class="tier-item">
                <span>${tier[0]}</span> – ${tier[1]}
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
                    <span>${player.name}</span>
                    <span>${player.tier}</span>
                </div>
            `).join("");
        }

        playerSearch.addEventListener("input", searchPlayers);

        // Ergebnisse beim Laden anzeigen
        searchPlayers();
    }

});
```
