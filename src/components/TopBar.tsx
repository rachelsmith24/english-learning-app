type TopBarProps = {
  title: string;
  subtitle: string;
  canGoBack?: boolean;
  onBack?: () => void;
};

export function TopBar({ title, subtitle, canGoBack = false, onBack }: TopBarProps) {
  return (
    <header className="hero-card">
      {canGoBack ? (
        <button className="back-button" onClick={onBack} type="button">
          ← Quay lại
        </button>
      ) : null}
      <p className="eyebrow">Học tiếng Anh đơn giản</p>
      <h1>{title}</h1>
      <p className="hero-subtitle">{subtitle}</p>
    </header>
  );
}
