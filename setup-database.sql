-- 1. Create the settings table
CREATE TABLE IF NOT EXISTS public.settings (
  key text PRIMARY KEY,
  value jsonb NOT NULL,
  updated_at timestamp with time zone DEFAULT now()
);

-- Insert default AI setting if it doesn't exist
INSERT INTO public.settings (key, value)
VALUES ('ai_enabled', 'true')
ON CONFLICT (key) DO NOTHING;

-- 2. Create the services table
CREATE TABLE IF NOT EXISTS public.services (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL UNIQUE,
  description text,
  created_at timestamp with time zone DEFAULT now()
);

-- Insert some default services
INSERT INTO public.services (name, description)
VALUES 
  ('General Consultation', 'Standard medical check-up and consultation'),
  ('Dental', 'Dental check-ups, cleaning, and procedures'),
  ('Pediatrics', 'Medical care for infants, children, and adolescents'),
  ('Dermatology', 'Skin, hair, and nail consultations')
ON CONFLICT (name) DO NOTHING;

-- 3. Create the doctors table
CREATE TABLE IF NOT EXISTS public.doctors (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  specialization text,
  email text UNIQUE,
  availability_schedule jsonb DEFAULT '[]'::jsonb,
  created_at timestamp with time zone DEFAULT now()
);

-- Insert a default doctor
INSERT INTO public.doctors (name, specialization, email)
VALUES ('Dr. Smith', 'General Practitioner', 'dr.smith@example.com')
ON CONFLICT (email) DO NOTHING;

-- 4. Set up the appointments table (if not exists)
CREATE TABLE IF NOT EXISTS public.appointments (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  age integer,
  sex text,
  email text NOT NULL,
  concern text,
  appointment_date date NOT NULL,
  appointment_time time NOT NULL,
  status text DEFAULT 'pending',
  created_at timestamp with time zone DEFAULT now()
);

-- 5. Alter appointments table to add new columns (Safe if columns already exist)
DO $$
BEGIN
  BEGIN
    ALTER TABLE public.appointments ADD COLUMN services text[] DEFAULT '{}';
  EXCEPTION WHEN duplicate_column THEN RAISE NOTICE 'column services already exists';
  END;
  BEGIN
    ALTER TABLE public.appointments ADD COLUMN doctor_id uuid REFERENCES public.doctors(id);
  EXCEPTION WHEN duplicate_column THEN RAISE NOTICE 'column doctor_id already exists';
  END;
END $$;

-- Note: Ensure Row Level Security (RLS) is disabled if you want the API to just work without deep permissions for now
-- ALTER TABLE public.settings DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.services DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.doctors DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.appointments DISABLE ROW LEVEL SECURITY;
