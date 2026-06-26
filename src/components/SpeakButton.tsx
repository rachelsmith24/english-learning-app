type SpeakButtonProps = {
  text: string;
  onSpeak: (text: string) => void;
};

export function SpeakButton({ text, onSpeak }: SpeakButtonProps) {
  return (
    <button
      className="speak-button"
      onClick={() => onSpeak(text)}
      type="button"
      aria-label={`Nghe phát âm: ${text}`}
    >
      🔊 Nghe
    </button>
  );
}
