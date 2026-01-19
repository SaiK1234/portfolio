# EmailJS Setup Guide

This guide will help you set up EmailJS to enable email functionality for your contact form.

## Step 1: Create EmailJS Account

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## Step 2: Create Email Service

1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions for your chosen provider
5. Note down your **Service ID** (e.g., `service_abc123`)

## Step 3: Create Email Template

1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Use this comprehensive template content:

**Subject Line:**
```
Portfolio Contact: {{contact_subject}}
```

**Email Body:**
```
New Contact Form Message

===========================================
CONTACT DETAILS
===========================================

Name: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}
Date: {{sent_date}}

===========================================
MESSAGE
===========================================

{{formatted_message}}

===========================================
QUICK REPLY
===========================================

You can reply directly to this email to respond to {{from_name}}.

---
This message was sent from your portfolio contact form.
```

4. Save the template and note down your **Template ID** (e.g., `template_xyz789`)

**Alternative Simple Template:**
If you prefer a simpler format, use this:

```
Subject: Portfolio Contact: {{subject}}

From: {{from_name}} <{{from_email}}>
Subject: {{subject}}

Message:
{{message}}

---
Sent from portfolio contact form on {{sent_date}}
```

## Step 4: Get Public Key

1. Go to "Account" in your EmailJS dashboard
2. Find your **Public Key** (e.g., `user_abcdef123456`)

## Step 5: Update JavaScript Configuration

Open `js/main.js` and replace the following placeholders:

1. Replace `YOUR_PUBLIC_KEY` with your actual public key
2. Replace `YOUR_SERVICE_ID` with your service ID
3. Replace `YOUR_TEMPLATE_ID` with your template ID

The updated code should look like this:

```javascript
// Initialize EmailJS with your public key
(function() {
    emailjs.init("user_abcdef123456"); // Your actual public key
})();

// In the contact form submission function:
emailjs.send('service_abc123', 'template_xyz789', templateParams)
```

## Step 6: Test the Setup

1. Open your portfolio website
2. Fill out the contact form
3. Submit the form
4. Check if you receive the email at `saideepgoud.k1919@gmail.com`

## Troubleshooting

- **Email not sending**: Check browser console for errors
- **Invalid service ID**: Verify your service is active in EmailJS dashboard
- **Template not found**: Ensure template ID is correct
- **Public key error**: Verify your public key is correct

## Security Notes

- Never expose your private keys in client-side code
- Use environment variables for production
- Consider rate limiting for form submissions
- Validate all form inputs on both client and server side

## Free Tier Limits

EmailJS free tier includes:
- 200 emails per month
- 2 email services
- 2 email templates
- Basic support

For higher limits, consider upgrading to a paid plan.
