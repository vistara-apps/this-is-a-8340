import React from 'react';
import { FileText, Shield, MessageSquare, Star, Users, Clock, DollarSign } from 'lucide-react';

const Hero = ({ onNavigate }) => {
  const features = [
    {
      id: 'nda',
      title: 'NDA Generator',
      description: 'Create professional Non-Disclosure Agreements in minutes',
      icon: Shield,
      price: '£5',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      id: 'tenancy',
      title: 'Tenancy Agreement',
      description: 'Generate compliant rental agreements for landlords and tenants',
      icon: FileText,
      price: '£8',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      id: 'explainer',
      title: 'Legal Explainer',
      description: 'Understand complex legal documents in plain English',
      icon: MessageSquare,
      price: 'Free',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ];

  const benefits = [
    {
      icon: Clock,
      title: 'Save Time',
      description: 'Generate documents in minutes, not hours',
    },
    {
      icon: DollarSign,
      title: 'Save Money',
      description: 'Affordable pricing compared to traditional legal services',
    },
    {
      icon: Users,
      title: 'Easy to Use',
      description: 'Simple questionnaires guide you through the process',
    },
    {
      icon: Star,
      title: 'AI-Powered',
      description: 'Advanced AI ensures accuracy and compliance',
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-primary leading-tight">
            Your AI-powered legal document generator
          </h1>
          <p className="text-xl md:text-2xl text-primary/70 max-w-3xl mx-auto">
            Generate personalized legal documents like NDAs and tenancy agreements in plain English 
            for individuals and small businesses.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => onNavigate('nda')}
            className="btn-primary w-full sm:w-auto"
          >
            Generate Your First Document
          </button>
          <button
            onClick={() => onNavigate('explainer')}
            className="btn-secondary w-full sm:w-auto"
          >
            Try Legal Explainer
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.id}
              className="card hover:shadow-modal transition-shadow cursor-pointer group"
              onClick={() => onNavigate(feature.id)}
            >
              <div className={`inline-flex p-3 rounded-lg ${feature.bgColor} mb-4`}>
                <Icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">{feature.title}</h3>
              <p className="text-primary/70 mb-4">{feature.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-accent">{feature.price}</span>
                <span className="text-sm text-primary/50 group-hover:text-accent transition-colors">
                  Get started →
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Benefits Section */}
      <div className="bg-surface rounded-xl p-8 shadow-card">
        <h2 className="text-3xl font-semibold text-primary text-center mb-8">
          Why Choose LegalEase AI?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="text-center space-y-3">
                <div className="inline-flex p-3 rounded-lg bg-accent/10">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold text-primary">{benefit.title}</h3>
                <p className="text-sm text-primary/70">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pricing CTA */}
      <div className="bg-accent rounded-xl p-8 text-center text-white">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Affordable Legal Documents for Everyone
        </h2>
        <p className="text-lg opacity-90 mb-6">
          Pay only for what you need. No hidden fees, no subscriptions required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <span className="text-lg">NDAs from £5 • Tenancy Agreements from £8</span>
        </div>
      </div>
    </div>
  );
};

export default Hero;