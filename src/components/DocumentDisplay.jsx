import React from 'react';
import { FileText, Copy, Check } from 'lucide-react';

const DocumentDisplay = ({ document, title = 'Generated Document' }) => {
  const [copied, setCopied] = React.useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(document);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  if (!document) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-accent" />
          <h3 className="text-lg font-medium text-primary">{title}</h3>
        </div>
        <button
          onClick={copyToClipboard}
          className="flex items-center space-x-2 text-sm text-primary hover:text-accent transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="bg-surface border border-border rounded-lg p-6 max-h-96 overflow-y-auto">
        <pre className="whitespace-pre-wrap text-sm text-primary font-mono leading-relaxed">
          {document}
        </pre>
      </div>
    </div>
  );
};

export default DocumentDisplay;