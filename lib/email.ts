import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD,
  },
});

export async function sendNotificationEmail(contactData: {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  description: string;
}) {
  if (!process.env.SMTP_EMAIL || !process.env.SMTP_PASSWORD) {
    console.warn('SMTP credentials not configured - skipping email notification');
    return { success: false, error: 'Email service not configured' };
  }

  const logoUrl = 'https://img.sanishtech.com/u/3577ad4e50b51b230d53a8c9e8e8e83e.png';

  try {
    await transporter.sendMail({
      from: `"KajKarma" <${process.env.SMTP_EMAIL}>`,
      to: 'kartikeya16.sharma@gmail.com',
      subject: '🔔 New Contact Form Submission - KajKarma',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <meta http-equiv="X-UA-Compatible" content="IE=edge">
          <title>New Contact Submission</title>
          <!--[if mso]>
          <style type="text/css">
            table {border-collapse: collapse;}
            .fallback-font {font-family: Arial, sans-serif !important;}
          </style>
          <![endif]-->
        </head>
        <body style="margin: 0; padding: 0; background-color: #f4f4f5; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f5;">
            <tr>
              <td align="center" style="padding: 20px 10px;">
                <!--[if mso]>
                <table role="presentation" width="600" cellpadding="0" cellspacing="0" align="center">
                <tr>
                <td>
                <![endif]-->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                  
                  <!-- Header -->
                  <tr>
                    <td style="background: linear-gradient(135deg, #6450F0 0%, #39208F 100%); background-color: #6450F0; padding: 24px 20px; text-align: center;">
                      <img src="${logoUrl}" alt="KajKarma" style="height: 40px; max-width: 150px; margin-bottom: 12px; display: block; margin-left: auto; margin-right: auto;" />
                      <h1 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 600; line-height: 1.3;">New Contact Submission</h1>
                      <p style="color: rgba(255,255,255,0.8); margin: 6px 0 0 0; font-size: 13px; line-height: 1.4;">You have received a new inquiry</p>
                    </td>
                  </tr>
                  
                  <!-- Content -->
                  <tr>
                    <td style="padding: 24px 20px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                        
                        <!-- Name -->
                        <tr>
                          <td style="padding-bottom: 16px;">
                            <p style="margin: 0 0 4px 0; font-size: 11px; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Full Name</p>
                            <p style="margin: 0; font-size: 15px; color: #111827; font-weight: 500; word-wrap: break-word;">${contactData.firstName} ${contactData.lastName}</p>
                          </td>
                        </tr>
                        
                        <!-- Phone -->
                        <tr>
                          <td style="padding-bottom: 16px;">
                            <p style="margin: 0 0 4px 0; font-size: 11px; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Phone Number</p>
                            <p style="margin: 0; font-size: 15px; color: #111827; font-weight: 500;">
                              <a href="tel:${contactData.phoneNumber}" style="color: #6450F0; text-decoration: none;">${contactData.phoneNumber}</a>
                            </p>
                          </td>
                        </tr>
                        
                        <!-- Divider -->
                        <tr>
                          <td style="padding: 8px 0 16px 0;">
                            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 0;" />
                          </td>
                        </tr>
                        
                        <!-- Description -->
                        <tr>
                          <td>
                            <p style="margin: 0 0 8px 0; font-size: 11px; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Project Description</p>
                            <div style="background-color: #f9fafb; border-radius: 8px; padding: 12px; border-left: 4px solid #6450F0;">
                              <p style="margin: 0; font-size: 14px; color: #374151; line-height: 1.5; word-wrap: break-word;">${contactData.description}</p>
                            </div>
                          </td>
                        </tr>
                        
                      </table>
                    </td>
                  </tr>
                  
                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #f9fafb; padding: 20px; text-align: center; border-top: 1px solid #e5e7eb;">
                      <p style="margin: 0; font-size: 12px; color: #6b7280; line-height: 1.4;">
                        This is an automated notification from KajKarma
                      </p>
                      <p style="margin: 6px 0 0 0; font-size: 11px; color: #9ca3af;">
                        © ${new Date().getFullYear()} KajKarma. All rights reserved.
                      </p>
                    </td>
                  </tr>
                  
                </table>
                <!--[if mso]>
                </td>
                </tr>
                </table>
                <![endif]-->
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    });
    return { success: true };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, error };
  }
}
