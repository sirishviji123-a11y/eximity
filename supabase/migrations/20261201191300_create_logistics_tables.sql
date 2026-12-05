/*
# Create logistics website tables

1. New Tables
- `shipments`: sample shipment records powering the public tracking page.
  - `id` (uuid, primary key)
  - `tracking_id` (text, unique, not null) — the public tracking number customers type in
  - `status` (text, not null) — current status label, e.g. "In Transit"
  - `origin` (text, not null)
  - `destination` (text, not null)
  - `current_location` (text, not null)
  - `dispatch_date` (date, not null)
  - `estimated_delivery` (date, not null)
  - `progress` (integer 0-100, not null) — delivery progress percentage for the timeline
  - `service` (text) — shipping method, e.g. "Air Freight"
  - `created_at` (timestamp)
- `quote_requests`: submissions from the "Get a Quote" form.
  - `id` (uuid, primary key)
  - `full_name`, `company_name`, `email`, `phone` (text) — requester details
  - `pickup_location`, `delivery_destination` (text) — route
  - `shipment_type`, `shipping_method` (text) — what is being shipped and how
  - `weight` (text) — approximate weight as entered
  - `requirements` (text) — additional notes
  - `created_at` (timestamp)
- `contact_messages`: submissions from the Contact Us form.
  - `id` (uuid, primary key)
  - `name`, `email`, `phone`, `subject`, `message` (text)
  - `created_at` (timestamp)

2. Security
- RLS enabled on all three tables.
- Shipment lookup is intentionally public (anyone with a tracking number can
  check their shipment, like DHL/FedEx public tracking), so policies allow
  anon + authenticated SELECT with no ownership check; no one can list rows
  through the app because lookups are filtered by exact tracking id.
- Quote and contact forms accept anonymous submissions (INSERT only); nobody
  can read them back through the app.
- Grants match the policies for anon + authenticated.
*/

CREATE TABLE IF NOT EXISTS shipments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tracking_id text UNIQUE NOT NULL,
  status text NOT NULL,
  origin text NOT NULL,
  destination text NOT NULL,
  current_location text NOT NULL,
  dispatch_date date NOT NULL,
  estimated_delivery date NOT NULL,
  progress integer NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  service text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  company_name text,
  email text NOT NULL,
  phone text NOT NULL,
  pickup_location text NOT NULL,
  delivery_destination text NOT NULL,
  shipment_type text NOT NULL,
  shipping_method text,
  weight text,
  requirements text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_shipments_tracking_id ON shipments (tracking_id);

ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON shipments TO anon, authenticated;
GRANT INSERT ON quote_requests TO anon, authenticated;
GRANT INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can track a shipment" ON shipments;
CREATE POLICY "Anyone can track a shipment"
ON shipments FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can submit a quote request" ON quote_requests;
CREATE POLICY "Anyone can submit a quote request"
ON quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can send a contact message" ON contact_messages;
CREATE POLICY "Anyone can send a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
