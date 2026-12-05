/*
# Eximity Logistics — Enquiry Tables & Removal of Fictional Tracking Records

1. New Tables
- `product_sourcing_enquiries`: stores submissions from the Product Sourcing Form.
- `shipment_enquiries`: stores shipment status enquiries until a live carrier tracking API is connected.

2. Table Updates
- `quote_requests`: adds `origin_country` and `destination_country` columns for the international Logistics Form.
- `shipments`: deletes any fictional demo tracking records from the starter template.

3. Security
- RLS enabled on all enquiry tables.
- Anonymous and authenticated visitors may INSERT enquiries only; public SELECT is not permitted on enquiry tables.
*/

CREATE TABLE IF NOT EXISTS product_sourcing_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  company_name text,
  business_email text NOT NULL,
  phone_number text NOT NULL,
  country text NOT NULL,
  product_category text NOT NULL,
  product_description text NOT NULL,
  required_quantity text NOT NULL,
  destination_country text NOT NULL,
  additional_requirements text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS shipment_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number text NOT NULL,
  shipment_mode text,
  full_name text NOT NULL,
  company_name text,
  email text NOT NULL,
  phone text NOT NULL,
  origin_destination text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE quote_requests
  ADD COLUMN IF NOT EXISTS origin_country text,
  ADD COLUMN IF NOT EXISTS destination_country text;

-- Remove fictional demo tracking IDs seeded by the starter template
DELETE FROM shipments
WHERE tracking_id LIKE 'TLX-%';

ALTER TABLE product_sourcing_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipment_enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON product_sourcing_enquiries TO anon, authenticated;
GRANT INSERT ON shipment_enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a product sourcing enquiry" ON product_sourcing_enquiries;
CREATE POLICY "Anyone can submit a product sourcing enquiry"
ON product_sourcing_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can submit a shipment enquiry" ON shipment_enquiries;
CREATE POLICY "Anyone can submit a shipment enquiry"
ON shipment_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
