export const testCreatedEmail = ({ name, test }) => {
  return `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>New Test Available</title>
    </head>

    <body style="margin:0; padding:0; background-color:#f4f6f8;">
      <table width="100%" cellpadding="0" cellspacing="0" style="padding:20px 0;">
        <tr>
          <td align="center">
            
            <!-- Card -->
            <table width="100%" cellpadding="0" cellspacing="0"
              style="
                max-width:600px;
                background:#ffffff;
                border-radius:12px;
                overflow:hidden;
                box-shadow:0 8px 24px rgba(0,0,0,0.08);
                font-family:Arial, sans-serif;
              "
            >

              <!-- Header -->
              <tr>
                <td style="background:#FFD54F; padding:24px; text-align:center;">
                  <h1 style="margin:0; color:#ffffff; font-size:22px;">
                    📘 Matrubhasha
                  </h1>
                  <p style="margin:8px 0 0; color:#ffffff; font-size:14px;">
                    New Test Announcement
                  </p>
                </td>
              </tr>

              <!-- Body -->
              <tr>
                <td style="padding:28px; color:#1f2937;">
                  <h2 style="margin-top:0; font-size:20px;">
                    Hello ${name} 👋
                  </h2>

                  <p style="font-size:15px; line-height:1.6;">
                    A new test has just been created and is now available on
                    <b>Matrubhasha</b>. Here are the details:
                  </p>

                  <!-- Test Details -->
                  <table width="100%" cellpadding="0" cellspacing="0"
                    style="
                      background:#f9fafb;
                      border-radius:8px;
                      padding:16px;
                      margin:20px 0;
                      font-size:14px;
                    "
                  >
                    <tr>
                      <td style="padding:6px 0;"><b>📌 Title:</b></td>
                      <td style="padding:6px 0;">${test.title}</td>
                    </tr>
                    <tr>
                      <td style="padding:6px 0;"><b>📝 Description:</b></td>
                      <td style="padding:6px 0;">${test.description || "—"}</td>
                    </tr>
                    <tr>
                      <td style="padding:6px 0;"><b>📅 Date:</b></td>
                      <td style="padding:6px 0;">${new Date(test.date).toDateString()}</td>
                    </tr>
                    <tr>
                      <td style="padding:6px 0;"><b>💰 Fee:</b></td>
                      <td style="padding:6px 0;">₹${test.fee}</td>
                    </tr>
                  </table>

                  <!-- CTA -->
                  <div style="text-align:center; margin:28px 0;">
                  
                    <a href="${process.env.FRONTEND_URL}/auth/login"

                      style="
                        background:##FFD54F;
                        color:#ffffff;
                        text-decoration:none;
                        padding:12px 24px;
                        border-radius:8px;
                        font-size:15px;
                        display:inline-block;
                      "
                    >
                      View & Apply for Test
                    </a>
                  </div>

                  <p style="font-size:14px; color:#374151;">
                    Prepare well and give it your best shot 🌟
                  </p>

                  <p style="font-size:14px; margin-top:24px;">
                    Regards,<br />
                    <b>Matrubhasha Team</b>
                  </p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td
                  style="
                    background:#f1f5f9;
                    padding:16px;
                    text-align:center;
                    font-size:12px;
                    color:#6b7280;
                  "
                >
                  © ${new Date().getFullYear()} Matrubhasha. All rights reserved.
                </td>
              </tr>

            </table>

          </td>
        </tr>
      </table>
    </body>
  </html>
  `;
};
