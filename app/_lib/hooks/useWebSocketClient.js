import { useCallback, useEffect, useMemo, useState } from 'react';
import useWebSocket, { ReadyState } from 'react-use-websocket';
import { z } from 'zod';

// Define the schema for the types of messages
export const WebSocketMessageType = z.enum(['CONNECTION', 'STATUS', 'ERROR', 'HEARTBEAT']);
export const WebSocketStatusSchema = z.enum([
	'CONNECTING',
	'CONNECTED',
	'DISCONNECTED',
	'RECONNECTING',
	'FAILED',
]);

// Define the schema for the WebSocket message structure
export const WebSocketMessageSchema = z.object({
	type: WebSocketMessageType,
	status: WebSocketStatusSchema.optional(),
	referenceId: z.string().optional(),
	data: z.record(z.string(), z.unknown()).optional(),
	message: z.string().optional(),
	timestamp: z.string().optional(),
});

/**
 * Custom hook to manage WebSocket connections.
 * @param {string} webSocketUrl - The URL of the WebSocket server.
 * @returns {object} - An object containing methods and state related to the WebSocket connection.
 */
export function useWebSocketClient(webSocketUrl) {
	const [receivedMessage, setReceivedMessage] = useState(null);

	const { sendMessage, lastMessage, readyState } = useWebSocket(webSocketUrl || null, {
		shouldReconnect: () => true,
		reconnectAttempts: 10,
		reconnectInterval: 1000,
		// eslint-disable-next-line no-console
		onOpen: () => console.log('WebSocket connection opened'),
		// eslint-disable-next-line no-console
		onClose: () => console.log('WebSocket connection closed'),
		onError: (error) => console.error('WebSocket error:', error),
		// heartbeat: {
		// 	message: 'pong', // The client will respond with 'pong'
		// 	returnMessage: 'ping', // Expect 'ping' from server
		// 	timeout: 45000, // Time to wait for a ping before disconnecting
		// },
	});

	// Function to send a validated WebSocket message
	const sendMessageToServer = useCallback(
		(message) => {
			try {
				// Validate the message format with Zod
				const validatedMessage = WebSocketMessageSchema.parse(message);
				sendMessage(JSON.stringify(validatedMessage));
			} catch (error) {
				console.error('Invalid WebSocket message format:', error);
			}
		},
		[sendMessage]
	);

	// Parse and validate incoming messages with Zod
	useEffect(() => {
		if (lastMessage) {
			try {
				const parsedData = JSON.parse(lastMessage.data);
				const parsedMessage = WebSocketMessageSchema.safeParse(parsedData);
				if (parsedMessage.success) {
					setReceivedMessage(parsedMessage.data);
				} else {
					console.error('Received invalid WebSocket message:', parsedMessage.error);
				}
			} catch (error) {
				console.error('Error parsing WebSocket message:', error);
			}
		}
	}, [lastMessage]);

	// Derive connection status based on WebSocket readyState
	const connectionStatus = useMemo(() => {
		const status = {
			[ReadyState.CONNECTING]: 'CONNECTING',
			[ReadyState.OPEN]: 'CONNECTED',
			[ReadyState.CLOSING]: 'DISCONNECTED',
			[ReadyState.CLOSED]: 'DISCONNECTED',
		}[readyState];

		// Validate against WebSocketStatusSchema
		return WebSocketStatusSchema.parse(status);
	}, [readyState]);

	return {
		sendMessageToServer,
		receivedMessage,
		connectionStatus,
		readyState,
	};
}
