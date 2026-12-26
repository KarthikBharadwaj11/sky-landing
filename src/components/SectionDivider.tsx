export default function SectionDivider({ spaced = false }: { spaced?: boolean }) {
  return <div aria-hidden="true" className={`section-divider${spaced ? ' section-divider-spaced' : ''}`} />;
}
