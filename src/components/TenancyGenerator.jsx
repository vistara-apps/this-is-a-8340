import React, { useState } from 'react';
import { ArrowLeft, Home, Download } from 'lucide-react';
import DocumentGeneratorForm from './DocumentGeneratorForm';
import DocumentDisplay from './DocumentDisplay';
import PaymentButton from './PaymentButton';
import { generateTenancyAgreement } from '../services/aiService';

const TenancyGenerator = ({ onBack }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [generatedDocument, setGeneratedDocument] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const tenancyFields = [
    {
      id: 'landlordName',
      label: 'Landlord Name',
      type: 'text',
      required: true,
      placeholder: 'Full name of the landlord',
    },
    {
      id: 'tenantName',
      label: 'Tenant Name(s)',
      type: 'text',
      required: true,
      placeholder: 'Full name(s) of tenant(s)',
    },
    {
      id: 'propertyAddress',
      label: 'Property Address',
      type: 'textarea',
      required: true,
      placeholder: 'Full address of the rental property',
    },
    {
      id: 'monthlyRent',
      label: 'Monthly Rent (£)',
      type: 'number',
      required: true,
      placeholder: '1200',
    },
    {
      id: 'deposit',
      label: 'Security Deposit (£)',
      type: 'number',
      required: true,
      placeholder: '1200',
    },
    {
      id: 'tenancyType',
      label: 'Tenancy Type',
      type: 'select',
      required: true,
      options: [
        { value: 'fixed', label: 'Fixed Term' },
        { value: 'periodic', label: 'Periodic (rolling)' },
      ],
    },
    {
      id: 'tenancyLength',
      label: 'Tenancy Length',
      type: 'select',
      required: true,
      options: [
        { value: '6', label: '6 months' },
        { value: '12', label: '12 months' },
        { value: '18', label: '18 months' },
        { value: '24', label: '24 months' },
      ],
    },
    {
      id: 'startDate',
      label: 'Tenancy Start Date',
      type: 'date',
      required: true,
    },
    {
      id: 'furnished',
      label: 'Property Condition',
      type: 'select',
      required: true,
      options: [
        { value: 'furnished', label: 'Furnished' },
        { value: 'unfurnished', label: 'Unfurnished' },
        { value: 'part-furnished', label: 'Part Furnished' },
      ],
    },
    {
      id: 'petsAllowed',
      label: 'Pets Allowed',
      type: 'select',
      required: true,
      options: [
        { value: 'no', label: 'No pets allowed' },
        { value: 'yes', label: 'Pets allowed' },
        { value: 'with-permission', label: 'With landlord permission' },
      ],
    },
  ];

  const handleFormSubmit = async (data) => {
    setFormData(data);
    setIsGenerating(true);
    setError('');

    try {
      const document = await generateTenancyAgreement(data);
      setGeneratedDocument(document);
      setStep(2);
    } catch (err) {
      setError('Failed to generate document. Please try again.');
      console.error('Tenancy agreement generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePaymentSuccess = () => {
    setStep(4);
  };

  const downloadDocument = () => {
    const blob = new Blob([generatedDocument], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tenancy-agreement.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-primary hover:text-accent transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Home</span>
        </button>
      </div>

      <div className="card">
        <div className="flex items-center space-x-3 mb-6">
          <Home className="h-8 w-8 text-accent" />
          <div>
            <h1 className="text-3xl font-semibold text-primary">Tenancy Agreement Generator</h1>
            <p className="text-primary/70">Create a compliant rental agreement</p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {[
            { num: 1, label: 'Details', active: step >= 1 },
            { num: 2, label: 'Preview', active: step >= 2 },
            { num: 3, label: 'Payment', active: step >= 3 },
            { num: 4, label: 'Complete', active: step >= 4 },
          ].map((item, index) => (
            <div key={item.num} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  item.active
                    ? 'bg-accent text-white'
                    : 'bg-border text-primary/50'
                }`}
              >
                {item.num}
              </div>
              <span className={`ml-2 text-sm ${item.active ? 'text-primary' : 'text-primary/50'}`}>
                {item.label}
              </span>
              {index < 3 && (
                <div className={`w-12 h-0.5 mx-4 ${item.active ? 'bg-accent' : 'bg-border'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        {step === 1 && (
          <DocumentGeneratorForm
            fields={tenancyFields}
            onSubmit={handleFormSubmit}
            isSubmitting={isGenerating}
            error={error}
            submitButtonText={isGenerating ? 'Generating Agreement...' : 'Generate Agreement'}
          />
        )}

        {step === 2 && (
          <div className="space-y-6">
            <DocumentDisplay
              document={generatedDocument}
              title="Your Tenancy Agreement Preview"
            />
            <div className="flex flex-col sm:flex-row gap-4 justify-between">
              <button
                onClick={() => setStep(1)}
                className="btn-secondary"
              >
                Edit Details
              </button>
              <button
                onClick={() => setStep(3)}
                className="btn-primary"
              >
                Proceed to Payment (£8)
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-semibold text-primary">Complete Your Purchase</h2>
            <p className="text-primary/70">
              Pay £8 to download your personalized tenancy agreement
            </p>
            <PaymentButton
              amount="0.002"
              onSuccess={handlePaymentSuccess}
              type="oneTime"
            />
          </div>
        )}

        {step === 4 && (
          <div className="text-center space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h2 className="text-2xl font-semibold text-green-800 mb-2">
                Payment Successful!
              </h2>
              <p className="text-green-700">
                Your tenancy agreement has been generated and is ready for download.
              </p>
            </div>

            <DocumentDisplay
              document={generatedDocument}
              title="Your Final Tenancy Agreement"
            />

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={downloadDocument}
                className="btn-primary flex items-center space-x-2"
              >
                <Download className="h-5 w-5" />
                <span>Download Agreement</span>
              </button>
              <button
                onClick={onBack}
                className="btn-secondary"
              >
                Generate Another Document
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TenancyGenerator;