-- NeighborNet Seed Data
-- Run this AFTER schema.sql and AFTER creating test users through Supabase Auth

-- Note: Replace the UUIDs below with actual user IDs from your Supabase Auth dashboard
-- Or create users programmatically first

-- Sample Users (these need to be created in auth.users first)
-- For testing, create these users in Supabase Auth Dashboard:
-- 1. org@test.com (password: test1234) - role: org
-- 2. donor@test.com (password: test1234) - role: donor
-- 3. client@test.com (password: test1234) - role: client

-- After creating auth users, insert into public.users:
-- INSERT INTO public.users (id, email, role) VALUES
-- ('your-org-user-uuid', 'org@test.com', 'org'),
-- ('your-donor-user-uuid', 'donor@test.com', 'donor'),
-- ('your-client-user-uuid', 'client@test.com', 'client');

-- Sample Organization
-- Replace 'your-org-user-uuid' with actual UUID from auth.users
INSERT INTO public.organizations (id, user_id, name, address, lat, lng, verified, verification_status)
VALUES
  (
    '11111111-1111-1111-1111-111111111111',
    'your-org-user-uuid',
    'Community Care Center',
    '123 Main St, San Francisco, CA 94102',
    37.7749,
    -122.4194,
    TRUE,
    'verified'
  );

-- Sample Services
INSERT INTO public.services (org_id, type, hours, rules, notes, lat, lng)
VALUES
  (
    '11111111-1111-1111-1111-111111111111',
    'Food Bank',
    'Monday-Friday 9AM-5PM, Saturday 10AM-2PM',
    'Valid ID required, limit once per week',
    'Hot meals available Monday and Wednesday. Grocery packages available all days.',
    37.7749,
    -122.4194
  ),
  (
    '11111111-1111-1111-1111-111111111111',
    'Shelter',
    'Open 24/7, Check-in from 6PM-9PM',
    'Must be sober, no weapons, background check required',
    'Family rooms available. Pet-friendly shelter with limited space.',
    37.7749,
    -122.4194
  );

-- Sample Donation Needs
INSERT INTO public.donation_needs (org_id, item, quantity_needed, quantity_fulfilled, urgency, category, description, ai_summary)
VALUES
  (
    '11111111-1111-1111-1111-111111111111',
    'Winter Coats (Adult Sizes)',
    50,
    15,
    'critical',
    'Clothing',
    'We urgently need adult winter coats for the upcoming cold season. All sizes needed, especially large and extra-large.',
    'Critical need for 50 adult winter coats with 15 already fulfilled. Priority item for winter season preparation.'
  ),
  (
    '11111111-1111-1111-1111-111111111111',
    'Canned Food Items',
    200,
    50,
    'high',
    'Food',
    'Non-perishable canned goods needed for food bank. Prefer vegetables, soups, and proteins.',
    'High priority need for 200 canned food items. Currently 50 units fulfilled. Essential for food bank operations.'
  );

-- Sample Donor Claim
-- Replace 'your-donor-user-uuid' with actual UUID from auth.users
-- INSERT INTO public.donor_claims (donor_id, need_id, quantity, status)
-- SELECT
--   'your-donor-user-uuid',
--   id,
--   10,
--   'confirmed'
-- FROM public.donation_needs
-- WHERE item = 'Winter Coats (Adult Sizes)'
-- LIMIT 1;
