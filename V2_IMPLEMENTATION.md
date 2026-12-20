# Xpert Studio V2 implementation

The V2 upgrade preserves the existing visual identity while improving navigation, responsive
behavior, product storytelling, project presentation, accessibility, SEO and inquiry capture.

## Staging workflow

- Build and review changes on the `staging` branch.
- Public staging is deployed to the dedicated `xperteamz-staging` Vercel project at
  `https://xperteamz-staging.vercel.app`.
- Merge into `main` only after the staging build has been approved.

## Project inquiries

The contact form writes only to `public.project_requests` through a Supabase publishable key.
Browser clients receive `insert` permission only; submitted requests cannot be read, updated or
deleted from the public website.

The staging form is connected to the `Xpert Studio` Supabase project in the London region. Its
public project reference is `inhkbijkibbjjwcyotqo`.

1. Apply the migrations in `supabase/migrations` in timestamp order.
2. Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` on the target deployment.
3. Run the database RLS tests in `supabase/tests`.
4. Submit a test inquiry and verify the inserted row from the Supabase dashboard.

Never add a Supabase secret key or legacy service-role key to a `VITE_` environment variable.
