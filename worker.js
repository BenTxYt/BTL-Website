export default {
    async fetch(request, env) {
        const url = new URL(request.url);

        // API Test
        if (url.pathname === "/api") {
            return new Response(
                JSON.stringify({
                    status: "online",
                    message: "BTL API läuft!",
                    version: "1.0.0"
                }),
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Access-Control-Allow-Origin": "*"
                    }
                }
            );
        }

        // Website ausliefern
        return env.ASSETS.fetch(request);
    }
};
