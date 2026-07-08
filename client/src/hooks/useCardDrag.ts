import { useState, useCallback, useRef } from 'react';
import type { CardPosition } from '../types';

interface UseCardDragOptions {
  initialPosition: CardPosition;
  isActive: boolean; // 仅在手型模式激活
  onDragEnd: (position: CardPosition) => void;
}

export function useCardDrag({
  initialPosition,
  isActive,
  onDragEnd,
}: UseCardDragOptions) {
  const [position, setPosition] = useState<CardPosition>(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const saveTimerRef = useRef<ReturnType<typeof setTimeout>>();

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (!isActive) return;
      e.preventDefault();
      e.stopPropagation();

      setIsDragging(true);
      dragOffset.current = {
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      };
    },
    [isActive, position]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) return;
      e.preventDefault();

      const newPos = {
        ...position,
        x: e.clientX - dragOffset.current.x,
        y: e.clientY - dragOffset.current.y,
      };
      setPosition(newPos);
    },
    [isDragging, position]
  );

  const handleMouseUp = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);

    // Debounced save
    clearTimeout(saveTimerRef.current);
    const finalPosition = { ...position };
    saveTimerRef.current = setTimeout(() => {
      onDragEnd(finalPosition);
    }, 300);
  }, [isDragging, position, onDragEnd]);

  return {
    position,
    isDragging,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    setPosition,
  };
}
