type StepListProps = {
  steps: { title: string; description: string }[];
};

export default function StepList({ steps }: StepListProps) {
  return (
    <ol className="steps-list">
      {steps.map((step, index) => (
        <li key={step.title}>
          <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
