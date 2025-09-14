import React from 'react';

interface BaseModalProps {
  title: string;
  onCancel: () => void;
  children: React.ReactNode;
  width?: 'sm' | 'lg' | 'xl';
}

export default function BaseModal({
  title,
  onCancel,
  children,
  width = 'lg',
}: BaseModalProps) {
  return (
    <>
      <div
        className="modal-backdrop fade show"
        style={{ zIndex: 1040 }}
        onClick={onCancel}
      ></div>
      <div
        className="modal fade show"
        style={{ display: 'block', zIndex: 1050 }}
        tabIndex={-1}
        role="dialog"
      >
        <div className={`modal-dialog modal-${width}`}>
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{title}</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onCancel}
                aria-label="Close"
              />
            </div>
            <div className="modal-body">{children}</div>
          </div>
        </div>
      </div>
    </>
  );
}
