export function approvalStatusEmail({
  name,
  type,        // "PAYMENT" | "MARKS"
  status,      // "APPROVED" | "REJECTED"
  testTitle,
  score,
  reason,
}) {
  const isApproved = status === "APPROVED"

  const titleMap = {
    PAYMENT: "Payment",
    MARKS: "Marks",
  }

  const emoji = isApproved ? "✅" : "❌"
  const headerColor = isApproved ? "#16a34a" : "#dc2626"
  const badgeBg = isApproved ? "#dcfce7" : "#fee2e2"
  const badgeText = isApproved ? "#166534" : "#991b1b"

  return `
  <div style="font-family: Arial, sans-serif; background:#fff7ed; padding:24px">
    <div style="
      max-width:600px;
      margin:auto;
      background:#ffffff;
      border-radius:12px;
      overflow:hidden;
      border:1px solid #fde68a;
    ">

      <!-- Header -->
      <div style="
        background:#f59e0b;
        padding:20px;
        text-align:center;
        color:white;
      ">
        <h2 style="margin:0">${emoji} ${titleMap[type]} ${status}</h2>
      </div>

      <!-- Body -->
      <div style="padding:24px; color:#374151">
        <p>Hello <b>${name}</b>,</p>

        <p>
          Your <b>${titleMap[type].toLowerCase()}</b> submission for the test
          <b>${testTitle}</b> has been reviewed.
        </p>

        <div style="
          display:inline-block;
          margin:16px 0;
          padding:6px 14px;
          border-radius:9999px;
          background:${badgeBg};
          color:${badgeText};
          font-weight:600;
        ">
          ${status}
        </div>

        ${
          type === "MARKS" && isApproved
            ? `<p><b>Score:</b> ${score}</p>`
            : ""
        }

        ${
          !isApproved && reason
            ? `
              <p style="margin-top:12px">
                <b>Reason:</b><br/>
                <span style="color:#6b7280">${reason}</span>
              </p>
            `
            : ""
        }

        <p style="margin-top:20px">
          ${
            isApproved
              ? "You can now proceed further in your dashboard."
              : "You may re-submit after correcting the issue."
          }
        </p>

        <!-- CTA -->
        <a
          href="${process.env.FRONTEND_URL}/auth/login"
          style="
            display:inline-block;
            margin-top:18px;
            background:#f59e0b;
            color:#ffffff;
            padding:12px 22px;
            border-radius:8px;
            text-decoration:none;
            font-weight:600;
          "
        >
          Go to Dashboard
        </a>

        <p style="margin-top:28px; font-size:13px; color:#9ca3af">
          — Matrubhasha Team
        </p>
      </div>
    </div>
  </div>
  `
}
