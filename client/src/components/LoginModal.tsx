import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './ui/Button';
import Input from './ui/Input';
import Checkbox from './ui/Checkbox';
import Toast from './ui/Toast';
import { authService } from '../services/authService';
import { useAuthStore } from '../stores/authStore';

interface LoginModalProps {
  mode: 'login' | 'register';
  onClose: () => void;
  onSwitchMode: (mode: 'login' | 'register') => void;
}

export default function LoginModal({
  mode,
  onClose,
  onSwitchMode,
}: LoginModalProps) {
  const navigate = useNavigate();
  const { setToken, setUser, setLoginStatus } = useAuthStore();

  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [autoLogin, setAutoLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<{
    type: 'success' | 'error';
    message: string;
    visible: boolean;
  }>({ type: 'success', message: '', visible: false });

  const isLogin = mode === 'login';

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message, visible: true });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3000);
  };

  const handleSubmit = async () => {
    if (!account || !password) return;
    if (!isLogin && password !== confirmPassword) {
      showToast('error', '两次密码不一致');
      return;
    }

    setIsLoading(true);
    try {
      if (isLogin) {
        const res = await authService.login({ account, password, autoLogin });
        setToken(res.token);
        setUser(res.user);
        setLoginStatus('success');
        showToast('success', '登录成功！');
        setTimeout(() => navigate('/wall'), 500);
      } else {
        const res = await authService.register({
          account,
          password,
          confirmPassword,
        });
        setToken(res.token);
        setUser(res.user);
        setLoginStatus('success');
        showToast('success', '注册成功！');
        setTimeout(() => navigate('/wall'), 500);
      }
    } catch (err: any) {
      setLoginStatus('error', err.message);
      showToast('error', err.message || '操作失败');
    } finally {
      setIsLoading(false);
    }
  };

  const isSubmitDisabled = !account || !password || isLoading;

  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 top-1/2 z-50 bg-white rounded-modal pb-[24px] w-[400px]">
      {/* 标题栏 */}
      <div className="flex gap-[12px] items-start pt-[24px] px-[24px] w-full">
        <p className="flex-1 min-w-0 font-pingfang font-medium text-[16px] leading-[16px] text-text-primary opacity-0">
          知识管理
        </p>
        <button
          onClick={onClose}
          className="shrink-0 size-[14px] flex items-center justify-center"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M1 1L13 13M13 1L1 13"
              stroke="#848691"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* 内容区 */}
      <div className="flex flex-col gap-[24px] items-start px-[24px] w-full">
        <p className="w-full font-pingfang font-medium text-[20px] leading-[20px] text-text-primary">
          {isLogin ? '账号登录解锁更多功能' : '注册为Talon用户'}
        </p>

        <div className="flex flex-col gap-[40px] w-full">
          {/* 输入区 */}
          <div className="flex flex-col gap-[12px] w-full">
            <Input
              placeholder="输入用户账号"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
            />

            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="输入6-30位密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              isError={
                toast.type === 'error' && toast.message.includes('密码')
              }
              suffix={
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="size-[18px] flex items-center justify-center"
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path
                        d="M9 3C5 3 1.5 9 1.5 9S5 15 9 15s7.5-6 7.5-6S13 3 9 3Z"
                        stroke="#848691"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="9" cy="9" r="2.25" stroke="#848691" strokeWidth="1.5" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path
                        d="M9 3C5 3 1.5 9 1.5 9S5 15 9 15s7.5-6 7.5-6S13 3 9 3Z"
                        stroke="#848691"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="9" cy="9" r="2.25" stroke="#848691" strokeWidth="1.5" />
                      <line x1="2" y1="2" x2="16" y2="16" stroke="#848691" strokeWidth="1.5" />
                    </svg>
                  )}
                </button>
              }
            />

            {/* 注册模式额外输入 */}
            {!isLogin && (
              <Input
                type="password"
                placeholder="再次输入密码"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            )}

            {/* 登录按钮 */}
            <Button
              variant={isSubmitDisabled ? 'disabled' : 'primary'}
              size="lg"
              disabled={isSubmitDisabled}
              onClick={handleSubmit}
            >
              {isLogin ? '登录' : '注册/登录'}
            </Button>

            {/* 自动登录 (仅登录模式) */}
            {isLogin && (
              <Checkbox
                checked={autoLogin}
                onChange={setAutoLogin}
                label="自动登录"
              />
            )}
          </div>

          {/* 隐私政策 */}
          <div className="flex items-center justify-center px-[4px] w-full">
            <p className="font-pingfang text-[14px] leading-[14px] text-text-secondary text-center whitespace-nowrap">
              <span>{isLogin ? '登录' : '注册'}视为您已阅读并同意 </span>
              <span className="text-brand-blue">用户协议</span>
              <span>、</span>
              <span className="text-brand-blue">隐私政策</span>
            </p>
          </div>
        </div>
      </div>

      {/* Toast */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+12px)]">
        <Toast {...toast} />
      </div>
    </div>
  );
}
