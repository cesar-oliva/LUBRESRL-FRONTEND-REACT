import React from "react";
import { ContactFieldsProps } from "./types";

export const ContactFields: React.FC<ContactFieldsProps> = ({ formData, handleChange }) => (
  <>
    <div className="col-md-4 pe-2">
      <label>Contacto</label>
      <input type="text" name="contact_person" className="form-control" value={formData.contact_person} onChange={handleChange} required />
    </div>
    <div className="col-md-3 pe-2">
      <label>Teléfono</label>
      <input type="text" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required />
    </div>
    <div className="col-md-5 pe-2">
      <label>Email</label>
      <input type="text" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
    </div>
    <div className="col-md-12 pe-2">
      <label>Website</label>
      <input type="text" name="website" className="form-control" value={formData.website} onChange={handleChange} />
    </div>
  </>
);