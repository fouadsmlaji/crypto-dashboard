"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { ConnectionStatus } from "@/lib/types";

const MAX_RECONNECT_ATTEMPTS = 15;
const INITIAL_RECONNECT_DELAY_MS = 2000;
const MAX_RECONNECT_DELAY_MS = 30_000;

function getReconnectDelayMs(attempt: number): number {
  const delay = INITIAL_RECONNECT_DELAY_MS * Math.pow(1.5, attempt);
  return Math.min(delay, MAX_RECONNECT_DELAY_MS);
}

interface Options {
  url: string;
  onMessage?: (data: unknown) => void;
  enabled?: boolean;
}

export function useWebSocket({ url, onMessage, enabled = true }: Options) {
  const [status, setStatus] = useState<ConnectionStatus>("disconnected");
  const [reconnectTrigger, setReconnectTrigger] = useState(0);

  const wsRef = useRef<WebSocket | null>(null);
  const attemptCountRef = useRef(0);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const onMessageRef = useRef(onMessage);
  onMessageRef.current = onMessage;

  useEffect(() => {
    if (!enabled) {
      setStatus("disconnected");
      return;
    }

    let isMounted = true;
    attemptCountRef.current = 0;

    function connect() {
      if (!isMounted) return;

      const isRetry = attemptCountRef.current > 0;
      setStatus(isRetry ? "reconnecting" : "connecting");

      try {
        const ws = new WebSocket(url);
        wsRef.current = ws;

        ws.onopen = () => {
          if (!isMounted) {
            ws.close();
            return;
          }
          setStatus("connected");
          attemptCountRef.current = 0;
        };

        ws.onmessage = (ev) => {
          try {
            const data = JSON.parse(ev.data);
            onMessageRef.current?.(data);
          } catch {
            
          }
        };

        ws.onerror = () => {
      
        };

        ws.onclose = () => {
          if (!isMounted) return;
          wsRef.current = null;

          if (attemptCountRef.current < MAX_RECONNECT_ATTEMPTS) {
            const delay = getReconnectDelayMs(attemptCountRef.current);
            attemptCountRef.current += 1;
            setStatus("reconnecting");
            reconnectTimerRef.current = setTimeout(connect, delay);
          } else {
            setStatus("disconnected");
          }
        };
      } catch {
        setStatus("disconnected");
      }
    }

    connect();

    return () => {
      isMounted = false;
      clearTimeout(reconnectTimerRef.current);
      if (wsRef.current) {
        wsRef.current.onopen = null;
        wsRef.current.onmessage = null;
        wsRef.current.onerror = null;
        wsRef.current.onclose = null;
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [url, enabled, reconnectTrigger]);

  const reconnect = useCallback(() => setReconnectTrigger((n) => n + 1), []);

  return { status, reconnect };
}
