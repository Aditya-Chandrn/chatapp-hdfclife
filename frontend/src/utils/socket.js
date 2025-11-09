// frontend/src/utils/socket.js
import { io } from "socket.io-client";

// change base URL if backend runs on different host/port
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

export const socket = io(SOCKET_URL, { autoConnect: false });
