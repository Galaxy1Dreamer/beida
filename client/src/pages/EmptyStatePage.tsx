import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar/Sidebar';
import SaveIndicator from '../components/SaveIndicator/SaveIndicator';
import BottomToolbar from '../components/Toolbar/BottomToolbar';
import DropdownMenu from '../components/Toolbar/DropdownMenu';
import Overlay from '../components/ui/Overlay';
import PostModal from '../components/RichTextEditor/PostModal';
import { useAuthStore } from '../stores/authStore';
import { useUIStore } from '../stores/uiStore';

/** @see Figma Frame 323:2007 (空状态) */
export default function EmptyStatePage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const {
    activeTool,
    setActiveTool,
    isPostModalOpen,
    openPostModal,
    closePostModal,
    isDropdownOpen,
    openLoginModal,
    closeDropdown,
  } = useUIStore();

  // 未登录则重定向
  useEffect(() => {
    if (!isAuthenticated && !localStorage.getItem('token')) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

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
            <linearGradient id="emptyBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAFAFC" />
              <stop offset="100%" stopColor="#EDEDF0" />
            </linearGradient>
          </defs>
          <rect width="1820" height="1010" fill="url(#emptyBg)" />
        </svg>
      </div>

      {/* Sidebar */}
      <div className="absolute left-0 top-0 h-[1010px] z-10">
        <Sidebar visible />
      </div>

      {/* Save Indicator */}
      <div className="absolute right-[16px] top-[16px] z-10">
        <SaveIndicator status="saved" />
      </div>

      {/* Dropdown Menu — "发表建议" */}
      <div className="absolute left-[813px] top-[872px] z-20">
        <DropdownMenu
          isOpen={isDropdownOpen || true}
          onPublishClick={openPostModal}
        />
      </div>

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
          <PostModal onClose={closePostModal} onSaved={closePostModal} />
        </>
      )}
    </div>
  );
}
