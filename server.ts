import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '32kb' }));

function isEmailNotificationConfigured(): boolean {
  const ownerEmail = process.env.OWNER_NOTIFICATION_EMAIL?.trim();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  return Boolean(ownerEmail && resendApiKey);
}

app.get('/api/notification-status', (_req, res) => {
  res.json({
    emailConfigured: isEmailNotificationConfigured(),
    hasOwnerEmail: Boolean(process.env.OWNER_NOTIFICATION_EMAIL?.trim()),
    hasResendKey: Boolean(process.env.RESEND_API_KEY?.trim()),
  });
});

interface EnquiryNotificationBody {
  enquiryId?: string;
  fullName?: string;
  phoneNumber?: string;
  emailAddress?: string;
  propertyOfInterest?: string;
  subject?: string;
  message?: string;
  submissionDate?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

app.post('/api/notify-enquiry', async (req, res) => {
  const body = (req.body || {}) as EnquiryNotificationBody;
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim().slice(0, 120) : '';
  const phoneNumber = typeof body.phoneNumber === 'string' ? body.phoneNumber.trim().slice(0, 30) : '';
  const emailAddress = typeof body.emailAddress === 'string' ? body.emailAddress.trim().slice(0, 160) : '';
  const propertyOfInterest =
    typeof body.propertyOfInterest === 'string' ? body.propertyOfInterest.trim().slice(0, 100) : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim().slice(0, 150) : '';
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 2000) : '';
  const submissionDate = typeof body.submissionDate === 'string' ? body.submissionDate.trim().slice(0, 20) : '';
  const enquiryId = typeof body.enquiryId === 'string' ? body.enquiryId.trim().slice(0, 128) : '';

  if (!fullName || !phoneNumber || !propertyOfInterest || !subject || !message) {
    res.status(400).json({ emailSent: false, configured: isEmailNotificationConfigured(), error: 'Incomplete enquiry payload.' });
    return;
  }

  if (!isEmailNotificationConfigured()) {
    res.status(200).json({
      emailSent: false,
      configured: false,
      reason: 'Server email notification credentials (OWNER_NOTIFICATION_EMAIL and RESEND_API_KEY) are not configured.',
    });
    return;
  }

  const ownerEmail = process.env.OWNER_NOTIFICATION_EMAIL!.trim();
  const resendApiKey = process.env.RESEND_API_KEY!.trim();
  const fromAddress = process.env.EMAIL_FROM_ADDRESS?.trim() || 'Havila Consultant Enquiries <onboarding@resend.dev>';

  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [ownerEmail],
        subject: `[Havila Consultant] New Enquiry: ${subject}`,
        html: `
          <div style="font-family: Arial, sans-serif; color: #202820; max-width: 600px; margin: 0 auto;">
            <div style="background-color: #064B36; color: #FFFFFF; padding: 20px 24px;">
              <h2 style="margin: 0; color: #F4B900;">Havila Consultant</h2>
              <p style="margin: 4px 0 0; font-size: 13px;">New Property Enquiry Received</p>
            </div>
            <div style="padding: 24px; background-color: #F8F8F2; border: 1px solid #E5E7EB;">
              <p><strong>Reference ID:</strong> ${escapeHtml(enquiryId || 'N/A')}</p>
              <p><strong>Date:</strong> ${escapeHtml(submissionDate || new Date().toISOString().slice(0, 10))}</p>
              <p><strong>Full Name:</strong> ${escapeHtml(fullName)}</p>
              <p><strong>Phone Number:</strong> ${escapeHtml(phoneNumber)}</p>
              <p><strong>Email Address:</strong> ${escapeHtml(emailAddress || 'Not provided')}</p>
              <p><strong>Property of Interest:</strong> ${escapeHtml(propertyOfInterest)}</p>
              <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
              <hr style="border: 0; border-top: 1px solid #D1D5DB; margin: 16px 0;" />
              <p><strong>Message:</strong></p>
              <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
            </div>
          </div>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text();
      res.status(502).json({ emailSent: false, configured: true, error: `Email provider returned ${emailResponse.status}: ${errorText}` });
      return;
    }

    res.json({ emailSent: true, configured: true });
  } catch (err) {
    res.status(500).json({
      emailSent: false,
      configured: true,
      error: err instanceof Error ? err.message : 'Failed to send notification email.',
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Havila Consultant server running on port ${PORT}`);
  });
}

startServer();
