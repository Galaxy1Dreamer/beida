import { useNavigate } from 'react-router-dom';

/** 404 页面 — 极简设计，仅用 Figma 已有 Token */
export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center size-full bg-bg-extra-light">
      <div className="flex flex-col items-center gap-[16px]">
        <p
          className="text-[72px] leading-[72px]"
          style={{ fontFamily: '"PingFang SC", sans-serif', color: '#E3E3E4' }}
        >
          404
        </p>
        <p className="text-[16px] text-text-secondary">
          页面不存在
        </p>
        <button
          onClick={() => navigate('/')}
          className="bg-text-basic text-white px-[24px] py-[12px] rounded-btn text-[16px]"
        >
          返回首页
        </button>
      </div>
    </div>
  );
}
