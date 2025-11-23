# 🗄️ Database Setup - Manual Instructions

The tables need to be created manually via Supabase Dashboard. Here's how:

## Quick Setup (2 minutes)

### Step 1: Open Supabase SQL Editor

**Click this link:** https://supabase.com/dashboard/project/fpqzzbvkjwdesutexxim/sql/new

### Step 2: Copy the SQL

Open the file: `/supabase/schema.sql` in your code editor

**Or copy from below:**

```sql
-- NeighborNet Database Schema
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('client', 'donor', 'org')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Organizations table
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  lat FLOAT8,
  lng FLOAT8,
  verified BOOLEAN DEFAULT FALSE,
  verification_status TEXT CHECK (verification_status IN ('pending', 'verified', 'suspect', 'rejected')),
  verification_notes TEXT,
  verification_confidence FLOAT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Services table
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  org_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  hours TEXT NOT NULL,
  rules TEXT,
  notes TEXT,
  lat FLOAT8,
  lng FLOAT8,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Donation needs table
CREATE TABLE IF NOT EXISTS public.donation_needs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  org_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  item TEXT NOT NULL,
  quantity_needed INT NOT NULL,
  quantity_fulfilled INT DEFAULT 0,
  urgency TEXT NOT NULL CHECK (urgency IN ('low', 'medium', 'high', 'critical')),
  category TEXT NOT NULL,
  ai_summary TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Donor claims table
CREATE TABLE IF NOT EXISTS public.donor_claims (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  donor_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  need_id UUID NOT NULL REFERENCES public.donation_needs(id) ON DELETE CASCADE,
  quantity INT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'delivered', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donation_needs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donor_claims ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own data" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can insert their own data" ON public.users
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own data" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- Organizations policies
CREATE POLICY "Anyone can view verified organizations" ON public.organizations
  FOR SELECT USING (verified = TRUE);

CREATE POLICY "Organization owners can view their org" ON public.organizations
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Organization owners can insert their org" ON public.organizations
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Organization owners can update their org" ON public.organizations
  FOR UPDATE USING (auth.uid() = user_id);

-- Services policies
CREATE POLICY "Anyone can view services" ON public.services
  FOR SELECT USING (TRUE);

CREATE POLICY "Organization owners can insert services" ON public.services
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.organizations
      WHERE id = org_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Organization owners can update their services" ON public.services
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.organizations
      WHERE id = org_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Organization owners can delete their services" ON public.services
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.organizations
      WHERE id = org_id AND user_id = auth.uid()
    )
  );

-- Donation needs policies
CREATE POLICY "Anyone can view donation needs" ON public.donation_needs
  FOR SELECT USING (TRUE);

CREATE POLICY "Organization owners can insert needs" ON public.donation_needs
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.organizations
      WHERE id = org_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Organization owners can update their needs" ON public.donation_needs
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.organizations
      WHERE id = org_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Organization owners can delete their needs" ON public.donation_needs
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.organizations
      WHERE id = org_id AND user_id = auth.uid()
    )
  );

-- Donor claims policies
CREATE POLICY "Anyone can view claims" ON public.donor_claims
  FOR SELECT USING (TRUE);

CREATE POLICY "Donors can insert their claims" ON public.donor_claims
  FOR INSERT WITH CHECK (auth.uid() = donor_id);

CREATE POLICY "Donors can update their claims" ON public.donor_claims
  FOR UPDATE USING (auth.uid() = donor_id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_organizations_user_id ON public.organizations(user_id);
CREATE INDEX IF NOT EXISTS idx_services_org_id ON public.services(org_id);
CREATE INDEX IF NOT EXISTS idx_donation_needs_org_id ON public.donation_needs(org_id);
CREATE INDEX IF NOT EXISTS idx_donation_needs_urgency ON public.donation_needs(urgency);
CREATE INDEX IF NOT EXISTS idx_donation_needs_category ON public.donation_needs(category);
CREATE INDEX IF NOT EXISTS idx_donor_claims_donor_id ON public.donor_claims(donor_id);
CREATE INDEX IF NOT EXISTS idx_donor_claims_need_id ON public.donor_claims(need_id);

-- Function to automatically update quantity_fulfilled when claim is created
CREATE OR REPLACE FUNCTION update_need_quantity()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.donation_needs
  SET quantity_fulfilled = quantity_fulfilled + NEW.quantity
  WHERE id = NEW.need_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_claim_created
  AFTER INSERT ON public.donor_claims
  FOR EACH ROW
  EXECUTE FUNCTION update_need_quantity();
```

### Step 3: Paste and Run

1. Paste ALL the SQL above into the Supabase SQL Editor
2. Click **"Run"** (or press Cmd/Ctrl + Enter)
3. Wait for "Success. No rows returned"

### Step 4: Verify

Click "Table Editor" in the left sidebar. You should see:
- ✅ users
- ✅ organizations
- ✅ services
- ✅ donation_needs
- ✅ donor_claims

## Then Run Your App

```bash
npm run dev
```

Visit: http://localhost:3000

---

## Why Manual?

The Supabase REST API requires special permissions that aren't available via the anon or service role keys for DDL operations (CREATE TABLE, etc.). The SQL Editor is the recommended way.

## Need Help?

If you see any errors:
1. Make sure you're logged into Supabase
2. Make sure you're in the right project (fpqzzbvkjwdesutexxim)
3. Try running the SQL in smaller chunks if needed

---

**After the SQL runs successfully, your database is ready and the app will work!** 🎉
