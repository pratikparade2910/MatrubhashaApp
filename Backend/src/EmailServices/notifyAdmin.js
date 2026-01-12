export const adminActionRequiredEmail = ({ adminName, type, user, test }) => `
<div style="background:#fffbeb; padding:32px; font-family:Inter, Arial, sans-serif;">
  <div style="
    max-width:600px;
    margin:auto;
    background:#ffffff;
    border-radius:14px;
    border:1px solid #fde68a;
    box-shadow:0 12px 30px rgba(0,0,0,0.08);
    overflow:hidden;
  ">

    <!-- Header -->
    <div style="background:#f59e0b; padding:20px 24px;">
      <h2 style="margin:0; color:#ffffff;">
        🔔 Admin Action Required
      </h2>
    </div>

    <!-- Body -->
    <div style="padding:24px; color:#1f2937;">
      <p>Hello <b>${adminName}</b>,</p>

      <p>
        A new <b>${type}</b> has been submitted and requires your review.
      </p>

      <div style="
        background:#fffbeb;
        border:1px solid #fde68a;
        border-radius:10px;
        padding:16px;
        margin:20px 0;
      ">
        <p><b>👤 Student:</b> ${user.name} (${user.email})</p>
        <p><b>📘 Test:</b> ${test.title}</p>
      </div>

      <p>
        Please log in to the admin dashboard to review and take action.
      </p>

    <a href="${process.env.FRONTEND_URL}/auth/login"

         style="
           display:inline-block;
           margin-top:16px;
           background:#f59e0b;
           color:#ffffff;
           padding:10px 18px;
           border-radius:8px;
           text-decoration:none;
           font-weight:600;
         ">
        Go to Admin Panel
      </a>

      <p style="margin-top:28px; font-size:14px; color:#6b7280;">
        — Automated Notification • Matrubhasha
      </p>
    </div>
  </div>
</div>
`
