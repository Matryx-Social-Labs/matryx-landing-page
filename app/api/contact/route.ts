import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

// Constructed per request, not at module scope: `new Resend()` throws without a
// key, and the key is a runtime secret that is empty during a CI `vercel build`.

// Simple in-memory rate limiting (for production, use Redis or similar)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 3; // Max 3 requests per minute per IP

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  record.count++;
  return true;
}

function sanitizeInput(input: string): string {
  // Remove potentially dangerous characters and trim
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove < and > to prevent HTML injection
    .slice(0, 10000); // Limit length
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 254;
}

function validateInput(name: string, email: string, message: string): { valid: boolean; error?: string } {
  if (!name || name.trim().length < 2 || name.length > 100) {
    return { valid: false, error: 'Name must be between 2 and 100 characters' };
  }

  if (!email || !validateEmail(email)) {
    return { valid: false, error: 'Please provide a valid email address' };
  }

  if (!message || message.trim().length < 10 || message.length > 5000) {
    return { valid: false, error: 'Message must be between 10 and 5000 characters' };
  }

  return { valid: true };
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 
               request.headers.get('x-real-ip') || 
               'unknown';

    // Rate limiting check
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const { name, email, message } = body;

    // Sanitize inputs
    const sanitizedName = sanitizeInput(name || '');
    const sanitizedEmail = sanitizeInput(email || '').toLowerCase();
    const sanitizedMessage = sanitizeInput(message || '');

    // Validate inputs
    const validation = validateInput(sanitizedName, sanitizedEmail, sanitizedMessage);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Check for API key
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not configured');
      return NextResponse.json(
        { error: 'Email service is not configured. Please contact support.' },
        { status: 500 }
      );
    }

    // Format timestamp for subject and email
    const timestamp = new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    // Send email using Resend
    const resend = new Resend(process.env.RESEND_API_KEY);
    const emailResult = await resend.emails.send({
      from: 'Matrix Social Labs <contact@matrixsociallabs.com>',
      to: process.env.CONTACT_EMAIL || 'contact@matrixsociallabs.com',
      replyTo: sanitizedEmail,
      subject: `💬 New Contact: ${sanitizedName} - ${timestamp}`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
              * { margin: 0; padding: 0; box-sizing: border-box; }
              body { 
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                line-height: 1.6; 
                color: #1a1a1a;
                background-color: #f5f5f5;
                padding: 20px;
              }
              .email-container { 
                max-width: 600px; 
                margin: 0 auto; 
                background: #ffffff;
                border-radius: 12px;
                overflow: hidden;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
              }
              .header { 
                background: linear-gradient(135deg, #8b5cf6 0%, #06b6d4 50%, #ec4899 100%);
                color: white; 
                padding: 40px 30px;
                text-align: center;
              }
              .header h1 {
                font-size: 28px;
                font-weight: 700;
                margin-bottom: 8px;
                letter-spacing: -0.5px;
              }
              .header p {
                font-size: 14px;
                opacity: 0.95;
                font-weight: 400;
              }
              .content { 
                padding: 30px;
                background: #ffffff;
              }
              .field { 
                margin-bottom: 24px;
              }
              .field:last-child {
                margin-bottom: 0;
              }
              .label { 
                font-weight: 600; 
                color: #8b5cf6;
                font-size: 12px;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                margin-bottom: 8px;
                display: block;
              }
              .value { 
                padding: 14px 16px; 
                background: #f8f9fa;
                border-radius: 8px;
                border-left: 4px solid #8b5cf6;
                font-size: 15px;
                color: #1a1a1a;
                line-height: 1.6;
                word-wrap: break-word;
              }
              .value a {
                color: #8b5cf6;
                text-decoration: none;
                font-weight: 500;
              }
              .value a:hover {
                text-decoration: underline;
              }
              .message-value {
                white-space: pre-wrap;
                min-height: 100px;
              }
              .footer { 
                margin-top: 32px; 
                padding-top: 24px; 
                border-top: 2px solid #e5e7eb;
                font-size: 12px; 
                color: #6b7280;
                line-height: 1.8;
              }
              .footer p {
                margin-bottom: 4px;
              }
              .footer strong {
                color: #374151;
                font-weight: 600;
              }
              .brand-badge {
                display: inline-block;
                background: linear-gradient(135deg, #8b5cf6 0%, #06b6d4 50%, #ec4899 100%);
                color: white;
                padding: 6px 12px;
                border-radius: 6px;
                font-size: 11px;
                font-weight: 600;
                letter-spacing: 0.5px;
                margin-top: 8px;
              }
              .divider {
                height: 1px;
                background: linear-gradient(90deg, transparent, #e5e7eb, transparent);
                margin: 24px 0;
              }
              @media only screen and (max-width: 600px) {
                body { padding: 10px; }
                .header { padding: 30px 20px; }
                .header h1 { font-size: 24px; }
                .content { padding: 20px; }
              }
            </style>
          </head>
          <body>
            <div class="email-container">
              <div class="header">
                <h1>💬 New Contact Form Submission</h1>
                <p>Matrix Social Labs</p>
              </div>
              <div class="content">
                <div class="field">
                  <span class="label">👤 Name</span>
                  <div class="value">${sanitizedName}</div>
                </div>
                
                <div class="divider"></div>
                
                <div class="field">
                  <span class="label">📧 Email Address</span>
                  <div class="value">
                    <a href="mailto:${sanitizedEmail}">${sanitizedEmail}</a>
                  </div>
                </div>
                
                <div class="divider"></div>
                
                <div class="field">
                  <span class="label">💭 Message</span>
                  <div class="value message-value">${sanitizedMessage.replace(/\n/g, '\n')}</div>
                </div>
                
                <div class="footer">
                  <p><strong>📅 Submitted:</strong> ${new Date().toLocaleString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    timeZoneName: 'short'
                  })}</p>
                  <p><strong>🌐 IP Address:</strong> ${ip}</p>
                  <p><strong>🔗 Source:</strong> Matrix Social Labs Contact Form</p>
                  <div class="brand-badge">Digital products with a heartbeat</div>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
💬 NEW CONTACT FORM SUBMISSION
Matrix Social Labs
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 NAME
${sanitizedName}

📧 EMAIL
${sanitizedEmail}

💭 MESSAGE
${sanitizedMessage}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📅 Submitted: ${new Date().toLocaleString('en-US', { 
  weekday: 'long', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZoneName: 'short'
})}
🌐 IP Address: ${ip}
🔗 Source: Matrix Social Labs Contact Form

Digital products with a heartbeat
      `,
    });

    if (emailResult.error) {
      console.error('Resend error:', emailResult.error);
      return NextResponse.json(
        { error: 'Failed to send email. Please try again later.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { 
        success: true, 
        message: 'Your message has been sent successfully! We\'ll get back to you soon.' 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again later.' },
      { status: 500 }
    );
  }
}

// Only allow POST requests
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}

