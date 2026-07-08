import { useState, useRef, useCallback, useEffect } from 'react';
import CommentCard from './CommentCard';
import type { Comment, CardPosition } from '../../types';

interface DraggableCardProps {
  comment: Comment;
  position: CardPosition;
  isLiked: boolean;
  likeCount: number;
  onLike: () => void;
  isDragActive: boolean; // 手型模式拖拽激活
  onDragEnd: (id: string, position: CardPosition) => void;
}

export default function DraggableCard({
  comment,
  position: initialPosition,
  isLiked,
  likeCount,
  onLike,
  isDragActive,
  onDragEnd,
}: DraggableCardProps) {
  const [pos, setPos] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ startX: 0, startY: 0, posX: 0, posY: 0 });
  const saveTimer = useRef<ReturnType<typeof setTimeout>>();

  // Sync when comment position changes externally
  useEffect(() => {
    if (!isDragging) {
      setPos(initialPosition);
    }
  }, [initialPosition.x, initialPosition.y, initialPosition.rotation]);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragActive) return;
      e.stopPropagation();
      setIsDragging(true);
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        posX: pos.x,
        posY: pos.y,
      };
    },
    [isDragActive, pos]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      setPos({
        ...pos,
        x: dragRef.current.posX + dx,
        y: dragRef.current.posY + dy,
      });
    },
    [isDragging, pos]
  );

  const handleMouseUp = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);
    // Debounced save
    clearTimeout(saveTimer.current);
    const finalPos = { ...pos };
    saveTimer.current = setTimeout(() => {
      onDragEnd(comment.id, finalPos);
    }, 300);
  }, [isDragging, pos, comment.id, onDragEnd]);

  const cursor = isDragActive ? (isDragging ? 'grabbing' : 'grab') : 'default';

  return (
    <div
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{
        position: 'absolute',
        left: pos.x,
        top: pos.y,
        transform: `rotate(${pos.rotation}deg)`,
        cursor,
        zIndex: isDragging ? 100 : 1,
        userSelect: isDragging ? 'none' : 'auto',
      }}
    >
      <CommentCard
        comment={{
          ...comment,
          rotation: pos.rotation,
          backBarRotation: pos.backBarRotation,
        }}
        isLiked={isLiked}
        likeCount={likeCount}
        onLike={isDragActive ? () => {} : onLike}
        showBackBar
      />
    </div>
  );
}
