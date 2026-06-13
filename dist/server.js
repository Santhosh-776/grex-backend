import http from "http";
import app from "./app.js";
import { initializeSocketIO } from "./websocket/socket-handler.js";
const PORT = Number(process.env.PORT || 3001);
const server = http.createServer(app);
initializeSocketIO(server, {
    cors: {
        origin: ["http://localhost:3000"],
        credentials: true,
    },
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
});
server.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
//# sourceMappingURL=server.js.map