self.addEventListener("install", event => {
    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
    const url = new URL(event.request.url);

    if (url.pathname === "/api/generate") {

        const pin = String(
            Math.floor(1000 + Math.random() * 9000)
        );

        event.respondWith(
            new Response(
                JSON.stringify({
                    success: true,
                    pin: pin
                }),
                {
                    status: 200,
                    headers: {
                        "Content-Type": "application/json",
                        "Cache-Control": "no-store"
                    }
                }
            )
        );
    }
});
