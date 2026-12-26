document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // BTL WEBSITE - APP.JS
    // Version 1.0.2
    // ========================================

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
                <span class="ranking-position">${index + 1}</span>

                <div class="ranking-player">
                    <span class="player-name">${player.name}</span>
                    <span class="tier-badge">${player.tier}</span>
                </div>
            </div>
        `).join("");
    }

    // ========================================
    // TIER-SYSTEM
    // ========================================

    const tierList = document.getElementById("tierList");

    if (tierList) {
        const tiers = [
            "HT1", "LT1",
            "HT2", "LT2",
            "HT3", "LT3",
            "HT4", "LT4",
            "HT5", "LT5"
        ];

        tierList.innerHTML = tiers.map(tier => `
            <div class="tier-item">
                <span class="tier-badge">${tier}</span>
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
                    <span class="tier-badge">${player.tier}</span>
                </div>
            `).join("");
        }

        playerSearch.addEventListener("input", searchPlayers);

        searchPlayers();
    }

});
