# Deployment & Staging-to-Production Checklist

1. **GitHub:** Push this repository to a private GitHub repo owned by Compound Awesome Co.
2. **Separate Environments:** Create two Supabase projects (`compound-awesome-staging` and `compound-awesome-prod`) and two Razorpay key sets (`rzp_test_*` for staging, `rzp_live_*` for production).
3. **Vercel:** Import the GitHub repo in Vercel. Map `main` branch to Production env vars and `staging` / Preview branches to Staging env vars.
4. **Razorpay Webhooks:** Configure `https://<your-domain>/api/webhooks/razorpay` in Razorpay Dashboard -> Webhooks for `payment.captured` and `order.paid` events, and store the signing secret in `RAZORPAY_WEBHOOK_SECRET`.
5. **Admin MFA:** Enable TOTP MFA in Supabase Auth -> Providers/MFA so `/admin` enforces `aal2`.
