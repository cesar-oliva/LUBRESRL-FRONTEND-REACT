import React from 'react';

// Define a flexible type to handle the expected API error structure
type ErrorValue = string[] | Record<string, any>[] | string;
export interface FormErrorsDisplayProps {
  formErrors: Record<string, ErrorValue>;
}

/**
 * Component to display API validation errors, handling both simple field errors
 * and complex nested errors (like 'addresses', which is an array of objects).
 */
export default function FormErrorsDisplay({ formErrors }: FormErrorsDisplayProps) {
  if (!formErrors || Object.keys(formErrors).length === 0) {
    return null;
  }

  // Helper function to render the specific messages for a field
  const renderMessages = (field: string, messages: ErrorValue): React.ReactNode => {
    // 1. Handle Nested Array Errors (e.g., 'addresses': [{ street: ['required'] }])
    const isNestedArray = Array.isArray(messages) && typeof messages[0] === 'object';
    
    if (field === 'addresses' && isNestedArray) {
      // Treat messages as Array<Record<string, any>>
      const addressErrors = messages as Record<string, any>[];

      return (
        <ul className="list-unstyled mb-0 ms-3">
          {addressErrors.map((addrErrors, index) => (
            <li key={`addr-err-${index}`} className="mt-1">
              **Dirección #{index + 1}**:
              <ul className="list-unstyled ms-3">
                {Object.entries(addrErrors).map(([subField, subMessages]) => (
                  <li key={subField}>
                    - **{subField}**: {Array.isArray(subMessages) ? subMessages.join(', ') : String(subMessages)}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      );
    }

    // 2. Handle Simple Array Errors (e.g., 'document_number': ['already exists'])
    if (Array.isArray(messages)) {
      return messages.join(', ');
    }

    // 3. Handle Single String Error (Fallback)
    return String(messages);
  };

  return (
    <div className="alert alert-danger m-2">
      <h6 className="alert-heading mb-1">
        ❌ Error de Validación: Por favor, corrige los siguientes campos.
      </h6>
      <hr className="mt-1 mb-2" />
      {Object.entries(formErrors).map(([field, messages]) => {
        // Skip rendering if the array error is empty (e.g., a non-field error that's already processed)
        if (Array.isArray(messages) && messages.length === 0) {
          return null;
        }

        return (
          <div key={field} className="mb-2">
            <strong>{field}:</strong> {renderMessages(field, messages)}
          </div>
        );
      })}
    </div>
  );
}