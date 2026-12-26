```javascript
document.addEventListener("DOMContentLoaded", () => {
    // Rankings
    const rankingList = document.getElementById("rankingList");

    if (rankingList) {
        rankingList.innerHTML = `
            <div class="ranking-row">
                <span>1</span>
                <span>BTL Spieler</span>
                <span>HT1</span>
            </div>
            <div class="ranking-row">
                <span>2</span>
                <span>Spieler 2</span>
                <span>LT1</span>
            </div>
            <div class="ranking-row">
                <span>3</span>
                <span>Spieler 3</span>
                <span>HT2</span>
            </div>
        `;
    }

    // Tier-System
    const tierList = document.getElementById("tierList");

    if (tierList) {
        tierList.innerHTML = `
            <div class="tier-item">HT1 – High Tier 1</div>
            <div class="tier-item">LT1 – Low Tier 1</div>
            <div class="tier-item">HT2 – High Tier 2</div>
            <div class="tier-item">LT2 – Low Tier 2</div>
            <div class="tier-item">HT3 – High Tier 3</div>
            <div class="tier-item">LT3 – Low Tier 3</div>
            <div class="tier-item">HT4 – High Tier 4</div>
            <div class="tier-item">LT4 – Low Tier 4</div>
            <div class="tier-item">HT5 – High Tier 5</div>
            <div class="tier-item">LT5 – Low Tier 5</div>
        `;
    }

    // Spielersuche
    const playerSearch = document.getElementById("playerSearch");
    const playerResults = document.getElementById("playerResults");

    const players = [
        { name: "BTL Spieler", tier: "HT1" },
        { name: "Spieler 2", tier: "LT1" },
        { name: "Spieler 3", tier: "HT2" }
    ];

    if (playerSearch && playerResults) {
        playerSearch.addEventListener("input", () => {
            const search = playerSearch.value.toLowerCase();

            const results = players.filter(player =>
                player.name.toLowerCase().includes(search)
            );

            playerResults.innerHTML = results.map(player => `
                <div class="player-result">
                    <span>${player.name}</span>
                    <span>${player.tier}</span>
                </div>
            `).join("");
        });
    }
});
```
