export default {
    async fetch(request) {
        const url = new URL(request.url);

        if (url.pathname === "/api/health") {
            return Response.json({
                status: "healthy",
                service: "10-week-api",
                platform: "Cloudflare Workers",
                timestamp: new Date().toISOString()
            }, {
                headers: {
                    "Access-Control-Allow-Origin": "*",
                    "Cache-Control": "no-store"
                }
            });
        }

        return Response.json({
            message: "Cloud Deployment API",
            health: "/api/health"
        });
    }
};
