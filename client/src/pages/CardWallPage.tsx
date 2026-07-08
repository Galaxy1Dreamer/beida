import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Sidebar from '../components/Sidebar/Sidebar';
import DraggableCard from '../components/CommentCard/DraggableCard';
import type { CardPosition } from '../types';
import StatsHeader from '../components/StatsHeader/StatsHeader';
import SaveIndicator from '../components/SaveIndicator/SaveIndicator';
import BottomToolbar from '../components/Toolbar/BottomToolbar';
import DropdownMenu from '../components/Toolbar/DropdownMenu';
import Overlay from '../components/ui/Overlay';
import PostModal from '../components/RichTextEditor/PostModal';
import { useAuthStore } from '../stores/authStore';
import { useUIStore } from '../stores/uiStore';
import { useCommentStore } from '../stores/commentStore';
import { commentService } from '../services/commentService';
import { useWebSocket } from '../hooks/useWebSocket';
import type { Comment, WSMessage } from '../types';

/** @see Figma Frame 323:2349 (随机卡片墙) + 323:2007 (空状态) */
export default function CardWallPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();
  const { activeTool, setActiveTool, isPostModalOpen, openPostModal, closePostModal, isDropdownOpen, toggleDropdown, closeDropdown } = useUIStore();
  const { comments, totalCount, setComments, addComment, removeComment, updateComment, likedComments, likeCounts, toggleLike, setLikeCount, setTotalCount } = useCommentStore();

  const [lastSavedTime, setLastSavedTime] = useState<string>('');

  // 未登录则跳转
  useEffect(() => {
    if (!isAuthenticated && !localStorage.getItem('token')) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // 加载评论
  const { isLoading } = useQuery({
    queryKey: ['comments'],
    queryFn: commentService.getAll,
    refetchOnMount: true,
  });

  // Fetch and set comments
  useEffect(() => {
    commentService.getAll().then((data) => {
      setComments(data);
      const now = new Date().toLocaleString('zh-CN');
      setLastSavedTime(now);
    }).catch(() => {});
  }, [setComments]);

  // Fetch stats
  useEffect(() => {
    commentService.getStats().then((stats) => {
      setTotalCount(stats.totalCount);
    }).catch(() => {});
  }, [setTotalCount, totalCount]);

  // WebSocket handler
  const handleWSMessage = useCallback((message: WSMessage) => {
    switch (message.type) {
      case 'comment:new': {
        const newComment = message.payload as Comment;
        addComment(newComment);
        setTotalCount(totalCount + 1);
        queryClient.invalidateQueries({ queryKey: ['comments'] });
        break;
      }
      case 'comment:update': {
        const updatedComment = message.payload as Comment;
        updateComment(updatedComment);
        break;
      }
      case 'comment:delete': {
        const { id } = message.payload as { id: string };
        removeComment(id);
        break;
      }
      case 'comment:like': {
        const { commentId, likeCount } = message.payload as {
          commentId: string;
          likeCount: number;
        };
        setLikeCount(commentId, likeCount);
        break;
      }
    }
  }, [addComment, updateComment, removeComment, setLikeCount, setTotalCount, totalCount, queryClient]);

  const { isConnected, isReconnecting } = useWebSocket({ onMessage: handleWSMessage });

  // 点赞 mutation
  const likeMutation = useMutation({
    mutationFn: async (commentId: string) => {
      if (likedComments.has(commentId)) {
        return commentService.unlike(commentId);
      }
      return commentService.like(commentId);
    },
    onSuccess: (data, commentId) => {
      // toggleLike 处理 liked Set 状态
      toggleLike(commentId);
      // 用服务端返回的权威 likeCount 覆盖（避免 WS 竞态导致双倍计数）
      if (typeof data.likeCount === 'number') {
        setLikeCount(commentId, data.likeCount);
      }
    },
  });

  const handleLike = (commentId: string) => {
    likeMutation.mutate(commentId);
  };

  // 拖拽结束回调
  const handleDragEnd = useCallback(
    (id: string, position: CardPosition) => {
      commentService
        .updatePosition(id, {
          positionX: position.x,
          positionY: position.y,
          rotation: position.rotation,
          backBarRotation: position.backBarRotation,
        })
        .then(() => {
          const now = new Date().toLocaleString('zh-CN');
          setLastSavedTime(now);
        })
        .catch(() => {});
    },
    []
  );

  // 卡片布局位置（精确匹配 Figma 323:2349）
  const cardLayouts = [
    { left: 325, top: 193, rotation: 10, barRotation: -20 },
    { left: 1235, top: 241, rotation: -10, barRotation: -40 },
    { left: 629, top: 231, rotation: -10, barRotation: -40 },
    { left: 913, top: 195, rotation: 10, barRotation: -20 },
    { left: 296, top: 435, rotation: -10, barRotation: -40 },
    { left: 879, top: 475, rotation: -10, barRotation: -40 },
    { left: 578, top: 489, rotation: 10, barRotation: -20 },
    { left: 1163, top: 449, rotation: 10, barRotation: -20 },
  ];

  return (
    <div className="relative size-full bg-bg-extra-light overflow-hidden">
      {/* BG Decoration */}
      <div className="absolute inset-0">
        <svg width="100%" height="100%" viewBox="0 0 1820 1010" preserveAspectRatio="none" className="block">
          <defs>
            <linearGradient id="wallBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAFAFC" />
              <stop offset="100%" stopColor="#EDEDF0" />
            </linearGradient>
          </defs>
          <rect width="1820" height="1010" fill="url(#wallBg)" />
        </svg>
      </div>

      {/* WebSocket connection banner */}
      {isReconnecting && (
        <div className="absolute top-0 left-0 right-0 h-[28px] bg-yellow-light flex items-center justify-center z-50">
          <span className="font-pingfang text-[12px] leading-[12px] text-text-basic">
            正在重新连接...
          </span>
        </div>
      )}

      {/* Sidebar */}
      <div className="absolute left-0 top-0 h-[1010px] z-10">
        <Sidebar visible />
      </div>

      {/* Save Indicator */}
      <div className="absolute right-[16px] top-[16px] z-10">
        <SaveIndicator lastSavedTime={lastSavedTime} status="updated" />
      </div>

      {/* Stats Header */}
      <div className="-translate-x-1/2 absolute left-1/2 z-10" style={{ top: 'calc(50% - 463px)' }}>
        <StatsHeader totalCount={totalCount} />
      </div>

      {/* Comment Cards */}
      {isLoading ? (
        // Loading skeleton
        <div className="absolute inset-0 flex items-center justify-center gap-[40px]">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-[300px] h-[200px] rounded-card bg-bg-lighter animate-pulse"
            />
          ))}
        </div>
      ) : (
        comments.map((comment, i) => {
          const layout = cardLayouts[i % cardLayouts.length];
          const position: CardPosition = {
            x: comment.positionX || layout.left,
            y: comment.positionY || layout.top,
            rotation: comment.rotation ?? layout.rotation,
            backBarRotation: comment.backBarRotation ?? layout.barRotation,
          };
          return (
            <DraggableCard
              key={comment.id}
              comment={comment}
              position={position}
              isLiked={likedComments.has(comment.id)}
              likeCount={likeCounts[comment.id] ?? comment.likeCount ?? 0}
              onLike={() => handleLike(comment.id)}
              isDragActive={activeTool === 'hand'}
              onDragEnd={handleDragEnd}
            />
          );
        })
      )}

      {/* Empty state: 下拉菜单 "发表建议" */}
      {!isLoading && comments.length === 0 && (
        <div className="absolute left-[813px] top-[872px]">
          <DropdownMenu isOpen onPublishClick={openPostModal} />
        </div>
      )}

      {/* Bottom Toolbar */}
      <div
        className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 z-20"
        style={{ top: 'calc(50% + 433px)' }}
      >
        <BottomToolbar
          activeTool={activeTool}
          onToolChange={setActiveTool}
          onAddClick={openPostModal}
        />
      </div>

      {/* Post Modal */}
      {isPostModalOpen && (
        <>
          <Overlay onClick={closePostModal} />
          <PostModal
            onClose={closePostModal}
            onSaved={() => {
              const now = new Date().toLocaleString('zh-CN');
              setLastSavedTime(now);
            }}
          />
        </>
      )}
    </div>
  );
}
