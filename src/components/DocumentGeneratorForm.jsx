import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';

const DocumentGeneratorForm = ({ 
  fields, 
  onSubmit, 
  isSubmitting, 
  error, 
  submitButtonText = 'Generate Document' 
}) => {
  const [formData, setFormData] = useState({});
  const [validationErrors, setValidationErrors] = useState({});

  const handleInputChange = (fieldId, value) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
    // Clear validation error when user starts typing
    if (validationErrors[fieldId]) {
      setValidationErrors(prev => ({ ...prev, [fieldId]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    fields.forEach(field => {
      if (field.required && !formData[field.id]?.trim()) {
        errors[field.id] = `${field.label} is required`;
      }
    });
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const renderField = (field) => {
    const commonProps = {
      id: field.id,
      value: formData[field.id] || '',
      onChange: (e) => handleInputChange(field.id, e.target.value),
      placeholder: field.placeholder,
      className: `input-field ${validationErrors[field.id] ? 'border-destructive' : ''}`,
    };

    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            {...commonProps}
            rows={3}
            className={`${commonProps.className} resize-none`}
          />
        );
      
      case 'select':
        return (
          <select {...commonProps}>
            <option value="">Choose an option...</option>
            {field.options?.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      
      case 'number':
        return (
          <input
            {...commonProps}
            type="number"
            min="0"
            step="0.01"
          />
        );
      
      case 'date':
        return (
          <input
            {...commonProps}
            type="date"
            min={new Date().toISOString().split('T')[0]}
          />
        );
      
      default:
        return (
          <input
            {...commonProps}
            type="text"
          />
        );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fields.map(field => (
          <div key={field.id} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
            <label htmlFor={field.id} className="block text-sm font-medium text-primary mb-2">
              {field.label}
              {field.required && <span className="text-destructive ml-1">*</span>}
            </label>
            {renderField(field)}
            {validationErrors[field.id] && (
              <p className="mt-1 text-sm text-destructive">{validationErrors[field.id]}</p>
            )}
          </div>
        ))}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting && <Loader2 className="h-5 w-5 animate-spin" />}
          <span>{submitButtonText}</span>
        </button>
      </div>
    </form>
  );
};

export default DocumentGeneratorForm;