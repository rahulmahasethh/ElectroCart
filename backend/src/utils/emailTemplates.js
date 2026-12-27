export function resetPasswordEmail(link, minutes) {
  const text = [
    "Hello,",
    "",
    "We received a request to reset your ElectroCart password.",
    `Open this link within ${minutes} minutes to choose a new password:`,
    "",
    link,
    "",
    "If you did not request this, you can safely ignore this email. Your password stays the same.",
  ].join("\n");

  const html = `
<div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; color: #0f172a;">
  <h2 style="color: #1d4ed8;">Reset your ElectroCart password</h2>
  <p>We received a request to reset your ElectroCart account password.</p>
  <p style="margin: 24px 0;">
    <a
      href="${link}"
      style="display: inline-block; background: #2563eb; color: #ffffff; padding: 12px 20px; border-radius: 8px; text-decoration: none; font-weight: 600;"
    >
      Choose a new password
    </a>
  </p>
  <p>This link works for ${minutes} minutes and can only be used once.</p>
  <p style="color: #64748b; font-size: 14px;">
    If you did not request this, you can ignore this email.
  </p>
</div>
`;

  return { text, html };
}
