import { useState } from 'react';
import Button from '../ui/Button';
import { commentService } from '../../services/commentService';

interface PostModalProps {
  onClose: () => void;
  onSaved: () => void;
}

/** Figma 基础-工具栏 SVG 图标 */
function BoldIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 1h5a3 3 0 012.4 4.8A3 3 0 019 11H3V1z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 1v10M3 6h7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ItalicIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M6 1h6M7 11h4M9 1L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UnderlineIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M4 1v6a4 4 0 008 0V1M2 14h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function StrikethroughIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 8h12M5 8V5a3 3 0 016 0M10 8v2a2 2 0 01-4 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function BulletListIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="3" cy="4" r="1.5" fill="currentColor" />
      <path d="M6 4h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="3" cy="8" r="1.5" fill="currentColor" />
      <path d="M6 8h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="3" cy="12" r="1.5" fill="currentColor" />
      <path d="M6 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function OrderedListIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <text x="0" y="6" fontSize="10" fill="currentColor" fontWeight="bold">1</text>
      <path d="M6 4h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <text x="0" y="12" fontSize="10" fill="currentColor" fontWeight="bold">2</text>
      <path d="M6 10h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const toolbarButtons = [
  { id: 'bold', title: '加粗', Icon: BoldIcon },
  { id: 'italic', title: '倾斜', Icon: ItalicIcon },
  { id: 'underline', title: '下划线', Icon: UnderlineIcon },
  { id: 'strikethrough', title: '中划线', Icon: StrikethroughIcon },
  { id: 'ul', title: '无序列表', Icon: BulletListIcon },
  { id: 'ol', title: '有序列表', Icon: OrderedListIcon },
];

export default function PostModal({ onClose, onSaved }: PostModalProps) {
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeFormats, setActiveFormats] = useState<Set<string>>(new Set());

  const toggleFormat = (id: string) => {
    setActiveFormats((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setIsSubmitting(true);
    try {
      await commentService.create({ content: content.trim() });
      setContent('');
      onSaved();
      onClose();
    } catch (err: any) {
      alert(err.message || '发表失败');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 top-1/2 z-50 bg-white border border-border-light rounded-modal-lg pb-[24px] w-[600px] flex flex-col gap-[20px] items-center"
      style={{ boxShadow: '2px 2px 5px rgba(0, 0, 0, 0.1)' }}
    >
      {/* 标题栏 */}
      <div className="flex gap-[12px] items-start pt-[24px] px-[24px] w-full">
        <p className="flex-1 min-w-0 font-pingfang font-medium text-[16px] leading-[16px] text-text-basic">
          发表新想法
        </p>
        <button onClick={onClose} className="shrink-0 size-[14px] flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1L13 13M13 1L1 13" stroke="#848691" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* 编辑器区 */}
      <div className="flex flex-col items-start px-[24px] w-full">
        <div className="flex flex-col gap-[12px] w-full bg-white rounded-btn">
          {/* 工具栏 — Figma SVG 图标 */}
          <div className="flex gap-[9px] items-center">
            {toolbarButtons.map(({ id, title, Icon }) => (
              <button
                key={id}
                title={title}
                onClick={() => toggleFormat(id)}
                className={`flex items-center justify-center shrink-0 size-[30px] rounded-[9px] ${
                  activeFormats.has(id) ? 'bg-bg-lighter' : 'bg-white'
                }`}
                style={{ color: activeFormats.has(id) ? '#1677FF' : '#000311' }}
              >
                <Icon />
              </button>
            ))}
          </div>

          {/* 文本区域 */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={`现在的会议浓度太高了，经常一个上午都在反复同步相同的信息。建议严格执\n行"无议程、不会议"原则，且时长控制在30分钟内。现在的情况是：大家忙着\n开会，只能利用下班后的私人时间干活。`}
            className="w-full h-[300px] resize-none outline-none font-pingfang text-[16px] leading-[16px] text-text-basic bg-white"
            style={{ wordBreak: 'break-word' }}
          />
        </div>
      </div>

      {/* 提交按钮 — Figma: Regular, 16px, leading-[16px] */}
      <button
        disabled={!content.trim() || isSubmitting}
        onClick={handleSubmit}
        className={`flex items-center justify-center w-[200px] h-[48px] px-[24px] py-[12px] rounded-btn font-pingfang text-[16px] leading-[16px] whitespace-nowrap ${
          content.trim() && !isSubmitting
            ? 'bg-text-basic text-white'
            : 'bg-bg-lighter text-text-placeholder cursor-not-allowed'
        }`}
      >
        马上发表
      </button>
    </div>
  );
}
