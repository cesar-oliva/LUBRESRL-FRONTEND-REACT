import React from 'react';

// Tipo estandarizado para errores según backend
type ErrorValue = string | string[];

// Props del componente
export interface FormErrorsDisplayProps {
  formErrors?: Record<string, ErrorValue> | null; // puede venir vacío o null
}

/**
 * Componente para mostrar errores de validación simples.
 */
export default function FormErrorsDisplay({
  formErrors,
}: FormErrorsDisplayProps) {
  if (!formErrors || Object.keys(formErrors).length === 0) {
    return null;
  }

  // Convierte los errores a string para mostrarlos
  const renderMessages = (messages: ErrorValue): React.ReactNode => {
    if (!messages) return null;
    return Array.isArray(messages) ? messages.join(', ') : messages;
  };

  return (
    <div className="alert alert-danger m-2">
      <h6 className="alert-heading mb-1">
        ❌ Error de validación: por favor corrige los siguientes campos.
      </h6>
      <hr className="mt-1 mb-2" />
      {Object.entries(formErrors).map(([field, messages]) => {
        // Ignorar campos vacíos
        if (Array.isArray(messages) && messages.length === 0) return null;

        const label =
          field === 'non_field_errors' || field === 'detail'
            ? 'General'
            : field;

        return (
          <div key={field} className="mb-2">
            <strong>{label}:</strong> {renderMessages(messages)}
          </div>
        );
      })}
    </div>
  );
}
