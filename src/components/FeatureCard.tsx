type FeatureCardProps = {
  title: string;
  description: string;
};

export default function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <div data-animate="fade-up" className="card feature-card">
      <div className="card-body">
        <div>
          <h3 className="text-xl font-bold mb-3">{title}</h3>
          <p style={{ color: 'var(--text-secondary)' }}>{description}</p>
        </div>
      </div>
    </div>
  );
}
