import { SectionHeadingProps } from './SectionHeading.types';

export default function SectionHeading({ index, title, kicker }: SectionHeadingProps) {
  return (
    <div className="mb-10">
      <p className="font-mono text-xs tracking-[0.25em] uppercase text-copper-500 mb-3">
        {index} / {kicker}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900 tracking-tight">
        {title}
      </h2>
    </div>
  );
}
