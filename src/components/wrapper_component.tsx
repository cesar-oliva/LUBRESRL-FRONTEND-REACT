/**
 * ModalWrapper: Componente reutilizable para modales
 * Añade backdrop y posicionamiento para todos los modales
 */
import React from 'react';

interface ModalWrapperProps {
  children: React.ReactNode; // Lo que estará dentro del modal
  onClose: () => void; // Función para cerrar el modal
}

export function ModalWrapper({ children, onClose }: ModalWrapperProps) {
  return (
    <>
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 1040,
        }}
        onClick={onClose} // Cerrar al hacer clic en el fondo
      />

      {/* Contenedor modal */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          backgroundColor: 'white',
          borderRadius: '4px',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
          zIndex: 1050,
        }}
        onClick={(e) => e.stopPropagation()} // Evita cerrar al hacer clic dentro del modal
      >
        {children}
      </div>
    </>
  );
}
