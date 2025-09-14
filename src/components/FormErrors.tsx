interface FormErrorsProps {
  errors: Record<string, string[]>;
}

export default function FormErrors({ errors }: FormErrorsProps) {
  if (!Object.keys(errors).length) return null;

  return (
    <div className="alert alert-danger m-2">
      {Object.entries(errors).map(([field, messages]) => (
        <div key={field}>
          <strong>{field}:</strong> {messages.join(', ')}
        </div>
      ))}
    </div>
  );
}
