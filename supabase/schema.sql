-- NAVBATGO Database Schema
-- Multi-tenant queue management platform
-- Run this in Supabase SQL Editor

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Categories
CREATE TABLE organization_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name_uz TEXT NOT NULL,
  name_ru TEXT NOT NULL,
  name_en TEXT NOT NULL,
  icon TEXT DEFAULT 'Building2',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Organizations
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  logo_url TEXT,
  cover_url TEXT,
  category_id UUID REFERENCES organization_categories(id),
  contact_phone TEXT,
  website TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('active', 'pending', 'suspended')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_orgs_slug ON organizations(slug);
CREATE INDEX idx_orgs_status ON organizations(status);
CREATE INDEX idx_orgs_category ON organizations(category_id);

-- Branches
CREATE TABLE branches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  region TEXT NOT NULL,
  city TEXT NOT NULL,
  district TEXT,
  latitude DECIMAL(10, 7),
  longitude DECIMAL(10, 7),
  timezone TEXT DEFAULT 'Asia/Tashkent',
  working_hours JSONB DEFAULT '{}',
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_branches_org ON branches(organization_id);
CREATE INDEX idx_branches_city ON branches(city);

-- Services
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  branch_id UUID REFERENCES branches(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT,
  duration_minutes INT DEFAULT 20,
  price DECIMAL(12, 2),
  queue_type TEXT DEFAULT 'scheduled' CHECK (queue_type IN ('live', 'scheduled', 'walk_in', 'priority', 'department', 'multi_counter')),
  capacity INT DEFAULT 50,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_services_org ON services(organization_id);
CREATE INDEX idx_services_branch ON services(branch_id);

-- Staff
CREATE TABLE staff (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  branch_id UUID REFERENCES branches(id),
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'staff' CHECK (role IN ('staff', 'manager', 'admin', 'super_admin')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  auth_user_id UUID, -- links to Supabase auth.users
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_staff_org ON staff(organization_id);

-- Queue counters
CREATE TABLE queue_counters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  branch_id UUID NOT NULL REFERENCES branches(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  service_id UUID REFERENCES services(id),
  staff_id UUID REFERENCES staff(id),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paused', 'offline')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Appointments
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id),
  branch_id UUID NOT NULL REFERENCES branches(id),
  service_id UUID NOT NULL REFERENCES services(id),
  public_reference TEXT UNIQUE NOT NULL,
  visitor_name TEXT NOT NULL,
  visitor_phone TEXT NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME,
  queue_number TEXT NOT NULL,
  status TEXT DEFAULT 'reserved' CHECK (status IN (
    'reserved', 'waiting', 'approaching', 'called', 'serving', 'completed', 'cancelled', 'no_show'
  )),
  tracking_token_hash TEXT NOT NULL,
  checked_in_at TIMESTAMPTZ,
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX idx_appointments_ref ON appointments(public_reference);
CREATE INDEX idx_appointments_token ON appointments(tracking_token_hash);
CREATE INDEX idx_appointments_org_date ON appointments(organization_id, appointment_date);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_appointments_branch_date ON appointments(branch_id, appointment_date, status);

-- Queue number sequence per branch+date (atomic)
CREATE TABLE queue_sequences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  branch_id UUID NOT NULL REFERENCES branches(id),
  service_id UUID REFERENCES services(id),
  sequence_date DATE NOT NULL,
  last_number INT DEFAULT 0,
  prefix TEXT DEFAULT 'A',
  UNIQUE (branch_id, service_id, sequence_date)
);

-- Queue events (audit)
CREATE TABLE queue_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  appointment_id UUID NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  previous_status TEXT,
  new_status TEXT,
  staff_id UUID REFERENCES staff(id),
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_queue_events_appt ON queue_events(appointment_id);

-- Reviews
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  appointment_id UUID UNIQUE NOT NULL REFERENCES appointments(id),
  organization_id UUID NOT NULL REFERENCES organizations(id),
  rating INT CHECK (rating BETWEEN 1 AND 5),
  review_text TEXT,
  moderation_status TEXT DEFAULT 'pending' CHECK (moderation_status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  appointment_id UUID REFERENCES appointments(id),
  channel TEXT CHECK (channel IN ('in_app', 'sms', 'telegram', 'email')),
  notification_type TEXT,
  provider_status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Audit logs
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID REFERENCES organizations(id),
  actor_id UUID,
  action TEXT NOT NULL,
  entity_type TEXT,
  entity_id UUID,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Atomic queue number generation function
CREATE OR REPLACE FUNCTION generate_queue_number(
  p_branch_id UUID,
  p_service_id UUID,
  p_date DATE,
  p_prefix TEXT DEFAULT 'A'
) RETURNS TEXT AS $$
DECLARE
  v_num INT;
BEGIN
  INSERT INTO queue_sequences (branch_id, service_id, sequence_date, last_number, prefix)
  VALUES (p_branch_id, p_service_id, p_date, 1, p_prefix)
  ON CONFLICT (branch_id, service_id, sequence_date)
  DO UPDATE SET last_number = queue_sequences.last_number + 1
  RETURNING last_number INTO v_num;

  RETURN p_prefix || '-' || LPAD(v_num::TEXT, 3, '0');
END;
$$ LANGUAGE plpgsql;

-- RLS policies (basic — expand in production)
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Public read for active orgs
CREATE POLICY "Public can view active organizations"
  ON organizations FOR SELECT
  USING (status = 'active');

CREATE POLICY "Public can view active branches"
  ON branches FOR SELECT
  USING (status = 'active');

CREATE POLICY "Public can view active services"
  ON services FOR SELECT
  USING (is_active = true);

-- Appointments: only via tracking token (server-side) or staff
-- Do NOT expose appointments publicly by ID
