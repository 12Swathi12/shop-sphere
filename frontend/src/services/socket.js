import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000'; // Match backend port

const socket = io(SOCKET_URL);

export default socket;
