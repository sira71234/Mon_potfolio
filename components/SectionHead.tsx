import Reveal from "./Reveal";

export default function SectionHead({
  label,
  title,
  intro,
}: {
  label: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <Reveal className="sec-head">
      <p className="sec-label">{label}</p>
      <h2 className="sec-title">{title}</h2>
      {intro ? <p className="sec-intro">{intro}</p> : null}
    </Reveal>
  );
}
