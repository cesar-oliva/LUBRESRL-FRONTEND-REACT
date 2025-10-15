import { describe, expect, test, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react';
import { SupplierContactInfo } from '@features/suppliers/components';
// Note: 'beforeEach' is used correctly from Vitest, 
// no need to import 'beforeEach' from 'node:test'

const mockFormData = {
  contact_person: 'John Doe',
  phone: '1234567890',
  email: 'john.doe@example.com',
  website: 'https://example.com',
};

// Use vi.fn().mockClear() to ensure the mock is clean before each test
const mockOnChange = vi.fn(); 

describe('SupplierContactInfo Component Tests', () => {

  beforeEach(() => {
    render(
      <SupplierContactInfo 
        formData={mockFormData} 
        onChange={mockOnChange} 
      />
  );
  mockOnChange.mockClear(); 
  });


  test('should render all input fields and display initial values', () => {
  
  // 1. Test 'Contacto' field
    const contactInput = screen.getByRole('textbox', { name: /Contacto/i });
    expect(contactInput).toBeInTheDocument();
    expect(contactInput).toHaveValue(mockFormData.contact_person);
    // 2. Test 'Teléfono' field
    const phoneInput = screen.getByRole('textbox', { name: /Teléfono/i });
    expect(phoneInput).toBeInTheDocument();
    expect(phoneInput).toHaveValue(mockFormData.phone);

    // 3. Test 'Email' field
    const emailInput = screen.getByRole('textbox', { name: /Email/i });
    expect(emailInput).toBeInTheDocument();
    expect(emailInput).toHaveValue(mockFormData.email);

    // 4. Test 'Website' field
    const websiteInput = screen.getByRole('textbox', { name: /Website/i });
    expect(websiteInput).toBeInTheDocument();
    expect(websiteInput).toHaveValue(mockFormData.website);
  });

  test('should render the Teléfono field', () => {
    const phoneInput = screen.getByRole('textbox', { name: /Teléfono/i });
    expect(phoneInput).toBeInTheDocument(); 
  });

  test('should not find a field with the typo "Télefono"', () => {
    const missingInput = screen.queryByRole('textbox', { name: /Télefono/i });
    expect(missingInput).toBeNull();
  });

});