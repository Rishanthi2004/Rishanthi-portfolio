/**
 * Google Apps Script Web App for Portfolio Contact Form
 * -----------------------------------------------------
 * Receives POST requests from the portfolio Contact page and emails the
 * visitor's details directly to your Gmail inbox using MailApp.
 */

const RECIPIENT_EMAIL = 'rishanthisuresh2004@gmail.com';
const EMAIL_SUBJECT_PREFIX = '[Portfolio Contact] ';

/**
 * Health-check endpoint so opening the Web App URL in a browser confirms deployment.
 */
function doGet() {
  return createJsonResponse({
    ok: true,
    message: 'Portfolio contact endpoint is active.',
  });
}

/**
 * Handles contact form submissions sent via POST.
 * Expects JSON in `e.postData.contents` (sent with Content-Type: text/plain;charset=utf-8
 * to avoid CORS preflight) or form parameters in `e.parameter`.
 */
function doPost(e) {
  try {
    const payload = parsePayload(e);

    const name = sanitizeSingleLine(payload.name);
    const email = sanitizeSingleLine(payload.email);
    const subject = sanitizeSingleLine(payload.subject);
    const message = String(payload.message || '').trim();

    const validationError = validatePayload({ name, email, subject, message });
    if (validationError) {
      return createJsonResponse({
        ok: false,
        error: validationError,
      });
    }

    const emailSubject = EMAIL_SUBJECT_PREFIX + subject;
    const plainBody = [
      'New contact form submission from your portfolio:',
      '',
      'Name: ' + name,
      'Email: ' + email,
      'Subject: ' + subject,
      '',
      'Message:',
      message,
    ].join('\n');

    const htmlBody = [
      '<div style="font-family: Arial, sans-serif; color: #1A1625; line-height: 1.6;">',
      '  <h2 style="color: #6F48E5; margin-bottom: 16px;">New Portfolio Contact Message</h2>',
      '  <p><strong>Name:</strong> ' + escapeHtml(name) + '</p>',
      '  <p><strong>Email:</strong> <a href="mailto:' + escapeHtml(email) + '">' + escapeHtml(email) + '</a></p>',
      '  <p><strong>Subject:</strong> ' + escapeHtml(subject) + '</p>',
      '  <hr style="border: none; border-top: 1px solid #E6DCFE; margin: 16px 0;" />',
      '  <p><strong>Message:</strong></p>',
      '  <p style="white-space: pre-wrap;">' + escapeHtml(message) + '</p>',
      '</div>',
    ].join('\n');

    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: emailSubject,
      body: plainBody,
      htmlBody: htmlBody,
    });

    return createJsonResponse({
      ok: true,
      message: 'Message sent successfully.',
    });
  } catch (err) {
    return createJsonResponse({
      ok: false,
      error: 'Unable to send email at the moment. Please try again later.',
    });
  }
}

function parsePayload(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_parseErr) {
      // Fall back to form-encoded parameters if postData is not JSON.
    }
  }
  if (e && e.parameter) {
    return e.parameter;
  }
  return {};
}

function validatePayload(data) {
  if (!data.name || data.name.length < 2) {
    return 'Please enter your name (at least 2 characters).';
  }
  if (data.name.length > 120) {
    return 'Name must be 120 characters or fewer.';
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email) || data.email.length > 254) {
    return 'Please enter a valid email address.';
  }
  if (!data.subject || data.subject.length < 2) {
    return 'Please enter a subject (at least 2 characters).';
  }
  if (data.subject.length > 200) {
    return 'Subject must be 200 characters or fewer.';
  }
  if (!data.message || data.message.length < 10) {
    return 'Please enter a message (at least 10 characters).';
  }
  if (data.message.length > 5000) {
    return 'Message must be 5000 characters or fewer.';
  }
  return '';
}

function sanitizeSingleLine(value) {
  return String(value || '')
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}
