import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar/Sidebar';
import CommentCard from '../components/CommentCard/CommentCard';
import LoginModal from '../components/LoginModal';
import Overlay from '../components/ui/Overlay';
import { useAuthStore } from '../stores/authStore';
import { commentService } from '../services/commentService';
import type { Comment } from '../types';

/** @see Figma Frame 323:2106 (登录) + 323:2859 (登录流程) */
export default function LoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const [comments, setComments] = useState<Comment[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [modalMode, setModalMode] = useState<'login' | 'register'>('login');
  const [likedComments, setLikedComments] = useState<Set<string>>(new Set());

  // 如果已登录，重定向
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/wall', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // 加载背景评论卡片
  useEffect(() => {
    commentService
      .getAll()
      .then((data) => setComments(data.slice(0, 8)))
      .catch(() => {});
  }, []);

  // 背景卡片位置配置（精确匹配Figma 323:2106布局）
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
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1820 1010"
          preserveAspectRatio="none"
          className="block"
        >
          <defs>
            <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAFAFC" />
              <stop offset="100%" stopColor="#EDEDF0" />
            </linearGradient>
          </defs>
          <rect width="1820" height="1010" fill="url(#bgGrad)" />
        </svg>
      </div>

      {/* Sidebar */}
      <div className="absolute left-0 top-0 h-[1010px] z-10">
        <Sidebar visible={false} isLoginPage />
      </div>

      {/* Top right buttons */}
      <div className="absolute right-[20px] top-[20px] flex gap-[8px] z-30">
        <button
          onClick={() => {
            setModalMode('register');
            setIsModalOpen(true);
          }}
          className="flex items-center justify-center h-[40px] w-[100px] px-[24px] py-[12px] bg-white border border-border-base rounded-btn font-pingfang font-medium text-[16px] leading-[24px] text-text-primary"
        >
          注册
        </button>
        <button
          onClick={() => {
            setModalMode('login');
            setIsModalOpen(true);
          }}
          className="flex items-center justify-center h-[40px] w-[100px] px-[24px] py-[12px] bg-text-basic rounded-btn font-pingfang font-medium text-[16px] leading-[24px] text-white gap-[8px]"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="6.5" r="3.5" stroke="white" strokeWidth="1.5" />
            <path d="M2 16c0-3.5 3-6 7-6s7 2.5 7 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          登录
        </button>
      </div>

      {/* Background comment cards */}
      {comments.map((comment, i) => {
        const layout = cardLayouts[i % cardLayouts.length];
        return (
          <div
            key={comment.id}
            style={{
              position: 'absolute',
              left: layout.left,
              top: layout.top,
              transform: `rotate(${layout.rotation}deg)`,
            }}
          >
            <CommentCard
              comment={{
                ...comment,
                rotation: layout.rotation,
                backBarRotation: layout.barRotation,
              }}
              isLiked={likedComments.has(comment.id)}
              likeCount={comment.likeCount || 0}
              onLike={() => {}}
              showBackBar={true}
            />
          </div>
        );
      })}

      {/* Overlay */}
      {isModalOpen && (
        <>
          <Overlay onClick={() => setIsModalOpen(false)} />
          <LoginModal
            mode={modalMode}
            onClose={() => setIsModalOpen(false)}
            onSwitchMode={setModalMode}
          />
        </>
      )}
    </div>
  );
}
