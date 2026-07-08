import { useEffect, useRef, useCallback, useState } from 'react';
import type { WSMessage } from '../types';

const INITIAL_DELAY = 1000;
const MAX_DELAY = 30000;
const BACKOFF_MULTIPLIER = 2;

interface UseWebSocketOptions {
  onMessage: (message: WSMessage) => void;
}

export function useWebSocket({ onMessage }: UseWebSocketOptions) {
  const wsRef = useRef<WebSocket | null>(null);
  const retryDelayRef = useRef(INITIAL_DELAY);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const [isConnected, setIsConnected] = useState(false);
  const [isReconnecting, setIsReconnecting] = useState(false);

  const connect = useCallback(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
    const host = window.location.host;
    const ws = new WebSocket(`${protocol}://${host}/ws`);

    ws.onopen = () => {
      setIsConnected(true);
      setIsReconnecting(false);
      retryDelayRef.current = INITIAL_DELAY;
    };

    ws.onmessage = (event) => {
      try {
        const message: WSMessage = JSON.parse(event.data);
        onMessage(message);
      } catch {
        // ignore malformed messages
      }
    };

    ws.onclose = () => {
      setIsConnected(false);
      if (retryDelayRef.current <= MAX_DELAY) {
        setIsReconnecting(true);
        retryTimerRef.current = setTimeout(() => {
          retryDelayRef.current *= BACKOFF_MULTIPLIER;
          connect();
        }, retryDelayRef.current);
      }
    };

    ws.onerror = () => {
      ws.close();
    };

    wsRef.current = ws;
  }, [onMessage]);

  useEffect(() => {
    connect();
    return () => {
      clearTimeout(retryTimerRef.current);
      wsRef.current?.close();
    };
  }, [connect]);

  return { isConnected, isReconnecting };
}
