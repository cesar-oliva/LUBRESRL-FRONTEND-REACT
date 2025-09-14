import React, { useState } from 'react';
import { useSupplierApi } from '@apis/supplier_api';

interface Props {
  onCancel: () => void;
  onSuccess?: () => void; // callback cuando termine upload
  onUpload: () => Promise<void>;
}

export default function UploadSupplierModal({ onCancel, onSuccess }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const { uploadSupplierFile } = useSupplierApi();

  const handleFileUpload = async (file: File) => {
    setUploading(true);
    setProgress(0);

    try {
      const result = await uploadSupplierFile(file, (percent) => {
        setProgress(percent);
      });

      setUploading(false);
      setFile(null);
      setProgress(100);

      if (onSuccess) onSuccess();
    } catch (err) {
      setUploading(false);
      alert('Error subiendo archivo: ' + JSON.stringify(err));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    handleFileUpload(file);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="modal-backdrop fade show"
        onClick={onCancel}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
      ></div>

      {/* Modal */}
      <div
        className="modal show d-block"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            {/* Header */}
            <div className="modal-header">
              <h5 className="modal-title">Actualizar Proveedores</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onCancel}
              ></button>
            </div>

            {/* Body */}
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input
                    type="file"
                    className="form-control"
                    required
                    onChange={(e) =>
                      e.target.files && setFile(e.target.files[0])
                    }
                  />
                </div>

                <div className="d-flex justify-content-center">
                  <button
                    type="submit"
                    className="btn btn-outline-success w-50"
                    disabled={uploading}
                  >
                    <i className="fa-solid fa-upload me-2"></i>Subir
                  </button>
                </div>
              </form>

              {uploading && (
                <div className="my-3">
                  <div className="text-center mb-2">Actualizando...</div>
                  <div className="progress" style={{ height: '20px' }}>
                    <div
                      className="progress-bar progress-bar-striped progress-bar-animated bg-success"
                      role="progressbar"
                      style={{ width: `${progress}%` }}
                      aria-valuenow={progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
