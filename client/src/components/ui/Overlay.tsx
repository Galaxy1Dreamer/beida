interface OverlayProps {
  onClick?: () => void;
}

export default function Overlay({ onClick }: OverlayProps) {
  return (
    <div
      className="absolute inset-0 bg-text-basic opacity-20 z-40"
      onClick={onClick}
    />
  );
}
