# Website enquiries

`POST /api/enquiries` validates a minimal contact enquiry, checks its origin, applies a honeypot and best-effort per-Worker-isolate throttling, and sends it to the fixed `info@riva.skin` inbox via FormSubmit AJAX. No Supabase database is configured and this application does not persist enquiries. FormSubmit processes the email and its retention policy applies; the consent copy discloses that provider. Do not collect medical records here.

Activate the destination using the one-time FormSubmit email sent to the clinic inbox on the first submission. Acceptance by the provider is not proof of delivery to the inbox. Test actual receipt after activation before treating the channel as operational.

The rate limiter is a bounded in-memory guard, not a durable or distributed quota. Enable an edge rate-limit or a challenge if abuse appears. No enquiry contents are logged and no automatic resend is attempted after a timeout.

For the planned Supabase migration, retain the public form/API contract; add a server-only persistence adapter next to `deliverEnquiry`. Keep service credentials in Sites secrets, never in the browser. Use a stable submission ID/outbox before retrying both database writes and notification delivery.

The background clip and clinic interior photograph are reused from the existing Riva contact page, inspected on 10 December 2026. Video: `https://video.wixstatic.com/video/0727d6_fe0c4ab6078c4adea225bac7953f307c/480p/mp4/file.mp4`. Photo: `https://static.wixstatic.com/media/0727d6_59e420a4ca6545dd94594e406a2ace01~mv2.jpg`.

The contact backdrop uses a locally encoded forward/reverse loop at two-thirds of the original speed (15 seconds per cycle). Reduced-motion and data-saver preferences keep it paused.
