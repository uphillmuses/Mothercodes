CREATE TABLE public.discovery_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
GRANT ALL ON public.discovery_requests TO service_role;
ALTER TABLE public.discovery_requests ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.guide_signups (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
GRANT ALL ON public.guide_signups TO service_role;
ALTER TABLE public.guide_signups ENABLE ROW LEVEL SECURITY;