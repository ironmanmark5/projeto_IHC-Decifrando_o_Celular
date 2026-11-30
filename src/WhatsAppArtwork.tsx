import { UserRound } from "lucide-react";

export function Avatar() {
  return (
    <span className="wa-avatar" aria-hidden="true">
      <UserRound size={18} />
    </span>
  );
}

export function VoiceWave({ duration }: { duration: string }) {
  return (
    <span className="wa-wave">
      <span className="wa-bars" aria-hidden="true">
        {[0.35, 0.65, 0.45, 0.8, 1, 0.65, 0.9, 0.5, 0.7, 0.36, 0.56, 0.32].map((size, index) => (
          <span key={index} style={{ blockSize: `${size}rem` }} />
        ))}
      </span>
      <small>{duration}</small>
    </span>
  );
}
