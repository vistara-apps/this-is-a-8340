import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateNDA = async (formData) => {
  const prompt = `Generate a professional Non-Disclosure Agreement (NDA) with the following details:

Disclosing Party: ${formData.disclosingParty}
Receiving Party: ${formData.receivingParty}
Purpose: ${formData.purpose}
Duration: ${formData.duration}
Type: ${formData.mutualNDA === 'yes' ? 'Mutual NDA' : 'One-way NDA'}
Governing Law: ${formData.jurisdiction}

Please create a comprehensive, legally sound NDA in plain English that covers:
1. Definition of confidential information
2. Obligations of the receiving party
3. Exceptions to confidentiality
4. Return of information
5. Legal remedies
6. Duration and termination
7. Governing law and jurisdiction

Format the document professionally with clear sections and headings.`;

  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a legal document generator specializing in creating clear, professional legal documents in plain English. Always include proper legal structure and essential clauses while keeping language accessible.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 2000,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating NDA:', error);
    
    // Fallback template for demo purposes
    return `NON-DISCLOSURE AGREEMENT

This Non-Disclosure Agreement ("Agreement") is entered into between:

Disclosing Party: ${formData.disclosingParty}
Receiving Party: ${formData.receivingParty}

PURPOSE: ${formData.purpose}

1. CONFIDENTIAL INFORMATION
The Receiving Party acknowledges that during discussions, they may receive confidential information from the Disclosing Party. This includes all technical, business, and financial information.

2. OBLIGATIONS
The Receiving Party agrees to:
- Keep all confidential information strictly confidential
- Not disclose information to third parties without written consent
- Use information only for the stated purpose
- Take reasonable security measures to protect the information

3. DURATION
This agreement remains in effect for ${formData.duration === 'indefinite' ? 'an indefinite period' : formData.duration + ' year(s)'} from the date of signing.

4. GOVERNING LAW
This agreement shall be governed by the laws of ${formData.jurisdiction}.

5. LEGAL REMEDIES
Breach of this agreement may result in irreparable harm, and the Disclosing Party may seek injunctive relief and monetary damages.

Date: ${new Date().toLocaleDateString()}

Signatures:
_________________    _________________
${formData.disclosingParty}    ${formData.receivingParty}

[This is a simplified template. For complex agreements, consult a qualified lawyer.]`;
  }
};

export const generateTenancyAgreement = async (formData) => {
  const prompt = `Generate a professional tenancy agreement with the following details:

Landlord: ${formData.landlordName}
Tenant(s): ${formData.tenantName}
Property: ${formData.propertyAddress}
Monthly Rent: £${formData.monthlyRent}
Security Deposit: £${formData.deposit}
Tenancy Type: ${formData.tenancyType}
Duration: ${formData.tenancyLength} months
Start Date: ${formData.startDate}
Furnished: ${formData.furnished}
Pets: ${formData.petsAllowed}

Please create a comprehensive tenancy agreement that includes:
1. Parties and property details
2. Rent and payment terms
3. Deposit information
4. Tenant and landlord obligations
5. Property condition and inventory
6. Termination clauses
7. Legal compliance (UK law)

Format professionally with clear sections and plain English.`;

  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a legal document generator specializing in UK tenancy agreements. Create comprehensive, legally compliant rental agreements in plain English that protect both landlord and tenant rights.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 3000,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating tenancy agreement:', error);
    
    // Fallback template
    return `TENANCY AGREEMENT

This tenancy agreement is between:

Landlord: ${formData.landlordName}
Tenant(s): ${formData.tenantName}

PROPERTY DETAILS
Address: ${formData.propertyAddress}
Condition: ${formData.furnished}

TENANCY TERMS
Start Date: ${formData.startDate}
Duration: ${formData.tenancyLength} months (${formData.tenancyType} term)
Monthly Rent: £${formData.monthlyRent}
Security Deposit: £${formData.deposit}

RENT PAYMENT
Rent is payable monthly in advance on the first day of each month.

TENANT OBLIGATIONS
- Pay rent on time
- Keep property in good condition
- Not sublet without permission
- Allow landlord access for inspections (24 hours notice)

LANDLORD OBLIGATIONS
- Maintain property structure and installations
- Ensure property meets safety standards
- Protect tenant's deposit in approved scheme
- Provide gas safety certificates

PETS
${formData.petsAllowed === 'yes' ? 'Pets are allowed' : formData.petsAllowed === 'no' ? 'No pets allowed' : 'Pets allowed with landlord permission'}

TERMINATION
Either party may terminate with proper notice as required by law.

Date: ${new Date().toLocaleDateString()}

Signatures:
_________________    _________________
${formData.landlordName}      ${formData.tenantName}

[This is a basic template. Ensure compliance with current UK housing law.]`;
  }
};

export const explainLegalText = async (text) => {
  const prompt = `Please explain the following legal text in plain English. Break it down into simple terms that anyone can understand, highlighting key obligations, rights, and important consequences:

"${text}"

Provide a clear, comprehensive explanation that covers:
1. What this text actually means
2. Key obligations or rights it creates
3. Important consequences or implications
4. Any potential risks or benefits
5. Common situations where this might apply

Keep the explanation accessible while being accurate about the legal meaning.`;

  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a legal expert who specializes in explaining complex legal language in plain English. Your goal is to make legal text accessible to everyone while maintaining accuracy about legal meanings and implications.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.2,
      max_tokens: 1000,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error explaining legal text:', error);
    
    // Fallback explanation
    return `I'm sorry, but I cannot process this legal text right now due to a technical issue. 

Here's what you can do:
1. Try again in a few moments
2. Break the text into smaller sections
3. Check if the text contains any special characters that might cause issues

For immediate help with legal language, consider:
- Looking up key legal terms in a legal dictionary
- Consulting with a qualified lawyer for complex matters
- Using official government resources for common legal documents

Please note: Any explanation provided is for informational purposes only and should not be considered legal advice.`;
  }
};