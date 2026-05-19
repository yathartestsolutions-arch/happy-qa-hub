CREATE TABLE public.leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  phone TEXT,
  services TEXT,
  budget TEXT,
  timeline TEXT,
  message TEXT NOT NULL,
  recaptcha_score NUMERIC(3,2),
  recaptcha_success BOOLEAN,
  recaptcha_action TEXT,
  user_agent TEXT,
  ip_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Deny all client access. The contact form submits via a server function
-- using the service role, which bypasses RLS.
CREATE POLICY "No client access to leads"
  ON public.leads FOR SELECT
  USING (false);

CREATE INDEX idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX idx_leads_email ON public.leads (email);