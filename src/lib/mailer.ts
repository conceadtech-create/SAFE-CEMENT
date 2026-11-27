import nodemailer from 'nodemailer';

export interface NotificationPayload {
  type: 'enquiry' | 'distributor';
  referenceNumber: string;
  customerName: string;
  customerEmail?: string | null;
  mobileNumber: string;
  summaryLines: string[];
  salesRecipientEmail: string;
}

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) {
    return null;
  }
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === 'true';
  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

export async function sendSubmissionEmails(payload: NotificationPayload): Promise<string> {
  const transporter = getTransporter();
  const salesEmail = process.env.SALES_NOTIFICATION_EMAIL || payload.salesRecipientEmail || 'conceadtech@gmail.com';
  const from = process.env.SMTP_FROM || `SAFE CEMENT <${process.env.SMTP_USER || 'no-reply@safecement.in'}>`;

  if (!transporter) {
    console.info(
      `[Email Log - SMTP unconfigured] Would notify ${salesEmail} for ${payload.type} ${payload.referenceNumber}`
    );
    return 'logged_pending_smtp';
  }

  try {
    const subjectPrefix = payload.type === 'enquiry' ? 'New Cement Enquiry' : 'New Distributor Application';
    await transporter.sendMail({
      from,
      to: salesEmail,
      subject: `[SAFE CEMENT] ${subjectPrefix} - ${payload.referenceNumber}`,
      text: [
        `${subjectPrefix} received on SAFE CEMENT portal.`,
        `Reference Number: ${payload.referenceNumber}`,
        `Contact Name: ${payload.customerName}`,
        `Mobile: ${payload.mobileNumber}`,
        payload.customerEmail ? `Email: ${payload.customerEmail}` : '',
        '',
        ...payload.summaryLines,
      ]
        .filter(Boolean)
        .join('\n'),
    });

    if (payload.customerEmail && payload.customerEmail.includes('@')) {
      const ackTitle =
        payload.type === 'enquiry'
          ? 'Thank you for your SAFE CEMENT Enquiry'
          : 'SAFE CEMENT Distributorship Application Received';
      await transporter.sendMail({
        from,
        to: payload.customerEmail,
        subject: `${ackTitle} (${payload.referenceNumber})`,
        text: [
          `Dear ${payload.customerName},`,
          '',
          `Thank you for contacting Concead Technologies Private Limited (SAFE CEMENT).`,
          `We have received your submission and assigned Reference Number: ${payload.referenceNumber}.`,
          '',
          'Summary:',
          ...payload.summaryLines,
          '',
          'Our commercial team will review your details and get in touch shortly.',
          '',
          'Regards,',
          'SAFE CEMENT Sales Team',
          'Concead Technologies Private Limited',
        ].join('\n'),
      });
    }

    return 'sent';
  } catch (error) {
    console.error('SMTP email dispatch failed:', error);
    return 'failed';
  }
}
