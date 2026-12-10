# Website enquiries

`POST /api/enquiries` validates the contact form, checks its origin, applies a honeypot and best-effort per-Worker-isolate throttling, and sends to the fixed `info@riva.skin` inbox. No Supabase database is configured. The application does not persist enquiries. Do not collect medical records here.

## Resend configuration

1. Verify a sending domain in Resend, including the DNS records Resend supplies. Use a sending-only API key scoped to that domain when possible.
2. In GitHub → Settings → Secrets and variables → Actions → Repository secrets, add:
   - `RESEND_API_KEY`: the Resend API key.
   - `RESEND_FROM`: the sender at the verified domain, optionally `Riva Website <website@your-verified-domain>`.
3. In GitHub → Actions → **Test Resend email** → **Run workflow**, send a fixed setup email to `info@riva.skin`. The workflow uses repository secrets, never prints them and includes no patient data. Verify receipt in the inbox; an accepted API request alone does not prove inbox delivery.
4. Configure the same two values as production runtime secrets through Sites configuration and redeploy. GitHub Actions secrets are not automatically available inside the live Sites Worker. Never expose the API key through a `NEXT_PUBLIC_` or `VITE_` variable or put it in the hosting manifest.
5. After deployment, submit a clearly labelled test enquiry and confirm actual receipt and reply-to behavior.

Status: Resend code and the GitHub test workflow are prepared. Activation and live delivery are unverified until the API key and verified sender are configured in both systems.

With both runtime settings absent, the existing FormSubmit integration remains in use. With either setting present, the app requires both and sends only through Resend. A rejected or timed-out Resend request returns a failure; it does not retry through another provider. The fixed recipient and subject cannot be overridden through the public form. The validated visitor email is used only as reply-to. Plain-text email avoids HTML injection.

The existing FormSubmit destination needs its one-time inbox activation before that provider is operational. Neither provider acceptance nor passing automated tests proves inbox delivery.

The rate limiter is a bounded in-memory guard, not a durable or distributed quota. Enable an edge rate-limit or a challenge if abuse appears. No enquiry contents are logged and no automatic resend is attempted after a timeout.

For the planned Supabase migration, retain the public form/API contract; add a server-only persistence adapter next to `deliverEnquiry`. Keep service credentials in Sites secrets, never in the browser. Use a stable submission ID/outbox before retrying both database writes and notification delivery.

The background clip and clinic interior photograph are reused from the existing Riva contact page, inspected on 10 December 2026. Video: `https://video.wixstatic.com/video/0727d6_fe0c4ab6078c4adea225bac7953f307c/480p/mp4/file.mp4`. Photo: `https://static.wixstatic.com/media/0727d6_59e420a4ca6545dd94594e406a2ace01~mv2.jpg`.

The contact backdrop uses a locally encoded forward/reverse loop at two-thirds of the original speed (15 seconds per cycle). Reduced-motion and data-saver preferences keep it paused.
