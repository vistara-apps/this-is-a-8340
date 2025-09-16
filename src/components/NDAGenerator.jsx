import React, { useState } from 'react';
import { ArrowLeft, FileText, Download, Loader2 } from 'lucide-react';
import DocumentGeneratorForm from './DocumentGeneratorForm';
import DocumentDisplay from './DocumentDisplay';
import PaymentButton from './PaymentButton';
import { generateNDA } from '../services/aiService';

const NDAGenerator = ({ onBack }) => {
  const [step, setStep] = useState(1); // 1: form, 2: preview, 3: payment, 4: complete
  const [formData, setFormData] = useState({});
  const [generatedDocument, setGeneratedDocument] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const ndaFields = [
    {
      id: 'disclosingParty',
      label: 'Disclosing Party Name',
      type: 'text',
      required: true,
      placeholder: 'Company or individual sharing information',
    },
    {
      id: 'receivingParty',
      label: 'Receiving Party Name',
      type: 'text',
      required: true,
      placeholder: 'Company or individual receiving information',
    },
    {
      id: 'purpose',
      label: 'Purpose of Disclosure',
      type: 'textarea',
      required: true,
      placeholder: 'e.g., Discussing potential business partnership, employment interview, etc.',
    },
    {
      id: 'duration',
      label: 'Agreement Duration',
      type: 'select',
      required: true,
      options: [
        { value: '1', label: '1 year' },
        { value: '2', label: '2 years' },
        { value: '3', label: '3 years' },
        { value: '5', label: '5 years' },
        { value: 'indefinite', label: 'Indefinite' },
      ],
    },
    {
      id: 'mutualNDA',
      label: 'Mutual NDA',
      type: 'select',
      required: true,
      options: [
        { value: 'no', label: 'One-way (only one party discloses)' },
        { value: 'yes', label: 'Mutual (both parties disclose)' },
      ],
    },
    {
      id: 'jurisdiction',
      label: 'Governing Law',
      type: 'select',
      required: true,
      options: [
        { value: 'england', label: 'England and Wales' },
        { value: 'scotland', label: 'Scotland' },
        { value: 'ni', label: 'Northern Ireland' },
      ],
    },
  ];

  const handleFormSubmit = async (data) => {
    setFormData(data);
    setIsGenerating(true);
    setError('');

    try {
      const document = await generateNDA(data);
      setGeneratedDocument(document);
      setStep(2);
    } catch (err) {
      setError('Failed to generate document. Please try again.');
      console.error('NDA generation error:', err);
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
    a.download = 'nda-agreement.txt';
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
          <FileText className="h-8 w-8 text-accent" />
          <div>
            <h1 className="text-3xl font-semibold text-primary">NDA Generator</h1>
            <p className="text-primary/70">Create a professional Non-Disclosure Agreement</p>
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
            fields={ndaFields}
            onSubmit={handleFormSubmit}
            isSubmitting={isGenerating}
            error={error}
            submitButtonText={isGenerating ? 'Generating NDA...' : 'Generate NDA'}
          />
        )}

        {step === 2 && (
          <div className="space-y-6">
            <DocumentDisplay
              document={generatedDocument}
              title="Your NDA Preview"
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
                Proceed to Payment (£5)
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-semibold text-primary">Complete Your Purchase</h2>
            <p className="text-primary/70">
              Pay £5 to download your personalized NDA document
            </p>
            <PaymentButton
              amount="0.001"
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
                Your NDA has been generated and is ready for download.
              </p>
            </div>

            <DocumentDisplay
              document={generatedDocument}
              title="Your Final NDA Document"
            />

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={downloadDocument}
                className="btn-primary flex items-center space-x-2"
              >
                <Download className="h-5 w-5" />
                <span>Download NDA</span>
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

export default NDAGenerator;