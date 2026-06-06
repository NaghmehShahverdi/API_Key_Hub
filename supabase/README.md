# Supabase Setup

Run `api_keys.sql` in the Supabase SQL editor before using the dashboard.

The Next.js API routes expect these server environment variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Keep `SUPABASE_SERVICE_ROLE_KEY` server-only. Do not expose it to client
components or commit it to source control.
