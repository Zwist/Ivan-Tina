// Public Supabase settings. The publishable key is meant to be public:
// the database only lets visitors INSERT an RSVP, never read them (see supabase/schema.sql).
window.WEDDING_CONFIG = {
  supabaseUrl: "https://lncrcrbaofeuclvpikwf.supabase.co",
  supabaseKey: "sb_publishable_x1L2AN1jKTBPzDDzo-GhTw_3mk13ctr",

  // Google Form links for the RSVP button. Paste the full "https://docs.google.com/forms/d/e/…/viewform" links here.
  // While a link is empty, the button opens the built-in RSVP form (answers go to Supabase → Table Editor → rsvps).
  rsvpForms: {
    en: "",
    sr: "",
  },
};
