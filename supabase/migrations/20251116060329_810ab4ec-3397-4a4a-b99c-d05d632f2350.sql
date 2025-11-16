-- Create complaint_responses table for admin replies
CREATE TABLE public.complaint_responses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  complaint_id UUID NOT NULL REFERENCES public.complaints(id) ON DELETE CASCADE,
  staff_id UUID NOT NULL REFERENCES public.profiles(id),
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.complaint_responses ENABLE ROW LEVEL SECURITY;

-- Students can view responses to their own complaints
CREATE POLICY "Students can view responses to own complaints"
ON public.complaint_responses
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.complaints
    WHERE complaints.id = complaint_responses.complaint_id
    AND complaints.student_id = auth.uid()
  )
);

-- Staff can view all responses
CREATE POLICY "Staff can view all responses"
ON public.complaint_responses
FOR SELECT
USING (has_role(auth.uid(), 'staff') OR has_role(auth.uid(), 'admin'));

-- Staff can create responses
CREATE POLICY "Staff can create responses"
ON public.complaint_responses
FOR INSERT
WITH CHECK (has_role(auth.uid(), 'staff') OR has_role(auth.uid(), 'admin'));

-- Staff can update own responses
CREATE POLICY "Staff can update own responses"
ON public.complaint_responses
FOR UPDATE
USING (staff_id = auth.uid());

-- Staff can delete own responses
CREATE POLICY "Staff can delete own responses"
ON public.complaint_responses
FOR DELETE
USING (staff_id = auth.uid());

-- Trigger for updated_at
CREATE TRIGGER update_complaint_responses_updated_at
BEFORE UPDATE ON public.complaint_responses
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at();