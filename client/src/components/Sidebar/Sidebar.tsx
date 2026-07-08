import { useState, useEffect } from 'react';
import type { User } from '../../types';
import { userService } from '../../services/userService';
import Avatar from '../ui/Avatar';

interface SidebarProps {
  visible?: boolean;   // 登录页: opacity-0
  isLoginPage?: boolean; // 登录页底部为灰色icon
}

export default function Sidebar({ visible = true, isLoginPage = false }: SidebarProps) {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    userService.getAll().then(setUsers).catch(() => {});
  }, []);

  return (
    <div className="flex flex-col gap-[24px] items-center h-full w-[72px] bg-white border-r border-border-light py-[18px]">
      {/* Logo */}
      <div className="h-[30px] shrink-0 w-[29.922px] flex items-center justify-center">
        <svg
          width="30"
          height="30"
          viewBox="0 0 30 30"
          fill="none"
        >
          <rect width="30" height="30" rx="8" fill="#000311" />
          <path d="M7 21L15 9L23 21H7Z" fill="white" />
        </svg>
      </div>

      {/* Divider */}
      <div className="bg-border-light h-px shrink-0 w-[30px]" />

      {/* Menu area */}
      <div
        className={`flex flex-col gap-[18px] items-center flex-1 min-h-0 w-full ${
          visible ? '' : 'opacity-0'
        }`}
      >
        {users.map((user, i) => (
            <div key={user.id} className="relative shrink-0">
              <Avatar
                size={36}
                username={user.username}
                avatarType={user.avatarType}
                avatarText={user.avatarText}
                avatarBgColor={user.avatarBgColor}
              />
              {/* Notification dot — Figma: left-[42px] absolute from sidebar */}
              {i < 4 && (
                <div className="absolute size-[10px]" style={{ left: '42px', top: '13px' }}>
                  <svg width="10" height="10" viewBox="0 0 10 10">
                    <circle cx="5" cy="5" r="5" fill="#FF266F" />
                  </svg>
                </div>
              )}
            </div>
          ))}

        {/* Feedback button (last item, bordered) */}
        <div className="shrink-0 size-[36px] bg-white border border-border-light rounded-[30px] flex items-center justify-center">
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            style={{ transform: 'rotate(-90deg)' }}
          >
            <path
              d="M1 7H13M7 1L13 7L7 13"
              stroke="#848691"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Bottom — Figma: 登录页 bg-[#E3E3E4]+icon, 其他页 用户头像 */}
      <div className="relative shrink-0">
        {isLoginPage ? (
          <div className="size-[36px] bg-[#E3E3E4] rounded-[36px] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="6.5" r="3.5" stroke="white" strokeWidth="1.5" />
              <path d="M2 16c0-3.5 3-6 7-6s7 2.5 7 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        ) : (
          <>
            {users.length > 0 ? (
              <Avatar
                size={36}
                username={users[users.length - 1].username}
                avatarType={users[users.length - 1].avatarType}
                avatarText={users[users.length - 1].avatarText}
                avatarBgColor={users[users.length - 1].avatarBgColor}
              />
            ) : (
              <div className="size-[36px] bg-bg-lighter rounded-[36px] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="7" r="3" stroke="#848691" strokeWidth="1.2" />
                  <path d="M2 16C2 12.5 5 10 9 10s7 2.5 7 6" stroke="#848691" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </div>
            )}
          </>
        )}
        {/* Notification dot — Figma: left-[45px] top-[983px] */}
        <div className="absolute size-[10px]" style={{ left: '45px', top: '13px' }}>
          <svg width="10" height="10" viewBox="0 0 10 10">
            <circle cx="5" cy="5" r="5" fill="#FF266F" />
          </svg>
        </div>
      </div>
    </div>
  );
}
