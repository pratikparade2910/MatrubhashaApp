export const testUpdatedEmail = ({ name, test }) => `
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
      <h2 style="margin:0; color:#ffffff; font-size:22px;">
        ✏️ Test Updated
      </h2>
    </div>

    <!-- Body -->
    <div style="padding:24px; color:#1f2937;">
      <p style="font-size:15px;">
        Hello <b>${name}</b>,
      </p>

      <p style="font-size:15px; color:#374151;">
        The following test has been <b>updated</b>. Please review the latest details carefully.
      </p>

      <div style="
        background:#fffbeb;
        border:1px solid #fde68a;
        border-radius:10px;
        padding:16px;
        margin:20px 0;
      ">
        <p><b>📘 Title:</b> ${test.title}</p>
        <p><b>📝 Description:</b> ${test.description || "—"}</p>
        <p><b>📅 Date:</b> ${new Date(test.date).toDateString()}</p>
        <p><b>💰 Fee:</b> ₹${test.fee}</p>
      </div>

      ${test.link
        ? `
         <a href="${process.env.FRONTEND_URL}/auth/login"
            style="
            display:inline-block;
            margin-top:12px;
            background:#f59e0b;
            color:#ffffff;
            padding:10px 18px;
            border-radius:8px;
            text-decoration:none;
            font-weight:600;
          ">
            View Test
          </a>
        `
        : ""
    }

      <p style="margin-top:28px; color:#4b5563; font-size:14px;">
        Stay focused. Stay prepared.
      </p>

      <p style="font-weight:600; margin-top:8px;">
        — Matrubhasha Team 🌼
      </p>
    </div>
  </div>
</div>
`
