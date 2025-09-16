import React, { useState } from 'react';
import { ArrowLeft, MessageSquare, FileText, Upload, Loader2 } from 'lucide-react';
import { explainLegalText } from '../services/aiService';

const LegalExplainer = ({ onBack }) => {
  const [inputText, setInputText] = useState('');
  const [explanation, setExplanation] = useState('');
  const [isExplaining, setIsExplaining] = useState(false);
  const [error, setError] = useState('');

  const sampleTexts = [
    {
      title: 'NDA Clause',
      text: 'The Receiving Party agrees that all Confidential Information disclosed by the Disclosing Party shall be held in strict confidence and shall not be disclosed to any third parties without the prior written consent of the Disclosing Party.',
    },
    {
      title: 'Tenancy Clause',
      text: 'The Tenant covenants with the Landlord to pay the rent hereby reserved on the days and in the manner aforesaid without any deduction or set-off whatsoever.',
    },
    {
      title: 'Employment Clause',
      text: 'The Employee acknowledges that during the course of employment, the Employee may be exposed to and acquire confidential information and trade secrets.',
    },
  ];

  const handleExplain = async () => {
    if (!inputText.trim()) {
      setError('Please enter some legal text to explain.');
      return;
    }

    setIsExplaining(true);
    setError('');

    try {
      const result = await explainLegalText(inputText);
      setExplanation(result);
    } catch (err) {
      setError('Failed to explain text. Please try again.');
      console.error('Legal explanation error:', err);
    } finally {
      setIsExplaining(false);
    }
  };

  const loadSampleText = (text) => {
    setInputText(text);
    setExplanation('');
    setError('');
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
          <MessageSquare className="h-8 w-8 text-accent" />
          <div>
            <h1 className="text-3xl font-semibold text-primary">Legal Language Explainer</h1>
            <p className="text-primary/70">Get plain English explanations of complex legal text</p>
          </div>
        </div>

        {/* Sample Texts */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-primary mb-3">Try these examples:</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {sampleTexts.map((sample, index) => (
              <button
                key={index}
                onClick={() => loadSampleText(sample.text)}
                className="text-left p-3 border border-border rounded-lg hover:border-accent transition-colors"
              >
                <div className="font-medium text-primary text-sm mb-1">{sample.title}</div>
                <div className="text-xs text-primary/60 line-clamp-2">{sample.text}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Input Section */}
        <div className="space-y-4">
          <div>
            <label htmlFor="legalText" className="block text-sm font-medium text-primary mb-2">
              Enter Legal Text to Explain
            </label>
            <textarea
              id="legalText"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste your legal clause or document section here..."
              className="input-field min-h-32 resize-none"
              rows={6}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            onClick={handleExplain}
            disabled={isExplaining || !inputText.trim()}
            className="btn-primary w-full sm:w-auto flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isExplaining ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Explaining...</span>
              </>
            ) : (
              <>
                <MessageSquare className="h-5 w-5" />
                <span>Explain This Text</span>
              </>
            )}
          </button>
        </div>

        {/* Explanation Output */}
        {explanation && (
          <div className="mt-8 space-y-4">
            <h3 className="text-lg font-medium text-primary">Plain English Explanation:</h3>
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="prose prose-sm max-w-none">
                <div className="whitespace-pre-wrap text-green-800">{explanation}</div>
              </div>
            </div>
          </div>
        )}

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <FileText className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-800 mb-2">How it works:</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Paste any legal text into the box above</li>
                <li>• Our AI analyzes the language and structure</li>
                <li>• Get clear explanations of what the text means</li>
                <li>• Understand your rights and obligations</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <strong>Disclaimer:</strong> This explanation is for informational purposes only and does not constitute legal advice. 
            For complex legal matters, please consult with a qualified lawyer.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LegalExplainer;