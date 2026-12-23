const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';

// Toggle to true (or set REACT_APP_ENABLE_EMAILJS=true) to re-enable live EmailJS delivery
export const EMAIL_INTEGRATION_ENABLED =
  process.env.REACT_APP_ENABLE_EMAILJS === 'true';

const EMAILJS_CONFIG = {
  serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_k3s12q2',
  templateId: process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_11umfxk',
  publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'tqvGV_Sl0QuCBuHuz'
};

/**
 * Send a website inquiry email through EmailJS REST API.
 * Matches standard EmailJS Contact Us template placeholders ({{title}}, {{name}}, {{email}}, {{time}}, {{message}})
 * while also including structured fields inside {{message}} and individual template parameters.
 */
export async function sendInquiryEmail({
  name,
  email,
  phone = '',
  company = '',
  productInterest = 'General Inquiry',
  message = '',
  sourcePage = 'Contact Page'
}) {
  if (!EMAIL_INTEGRATION_ENABLED) {
    return { sent: false, disabled: true };
  }

  const formattedTime = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata'
  });

  const cleanName = (name || '').trim();
  const cleanEmail = (email || '').trim();
  const cleanPhone = (phone || '').trim() || 'Not provided';
  const cleanCompany = (company || '').trim() || 'Not provided';
  const cleanInterest = (productInterest || '').trim() || 'General Inquiry';
  const cleanMessage = (message || '').trim() || 'No additional requirements provided.';

  const structuredMessage = [
    `Product / Inquiry Type: ${cleanInterest}`,
    `Phone: ${cleanPhone}`,
    `Email: ${cleanEmail}`,
    `Company: ${cleanCompany}`,
    `Source: ${sourcePage}`,
    '',
    'Customer Requirements:',
    cleanMessage
  ].join('\n');

  const payload = {
    service_id: EMAILJS_CONFIG.serviceId,
    template_id: EMAILJS_CONFIG.templateId,
    user_id: EMAILJS_CONFIG.publicKey,
    template_params: {
      title: cleanInterest,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      company: cleanCompany,
      productInterest: cleanInterest,
      source: sourcePage,
      time: `${formattedTime} IST`,
      message: structuredMessage
    }
  };

  const response = await fetch(EMAILJS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(errorText || `Email service returned HTTP ${response.status}`);
  }

  return { sent: true, disabled: false };
}
