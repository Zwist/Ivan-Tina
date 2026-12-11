// Public Supabase settings. The publishable key is meant to be public:
// the database only lets visitors INSERT an RSVP, never read them (see supabase/schema.sql).
window.WEDDING_CONFIG = {
  supabaseUrl: "https://lncrcrbaofeuclvpikwf.supabase.co",
  supabaseKey: "sb_publishable_x1L2AN1jKTBPzDDzo-GhTw_3mk13ctr",

  // Google Form links for the RSVP button. Paste the full "https://docs.google.com/forms/d/e/…/viewform" links here.
  // While a link is empty, the button opens the built-in RSVP form (answers go to Supabase → Table Editor → rsvps).
  rsvpForms: {
    en: "https://docs.google.com/forms/d/e/1FAIpQLScUD_45otpTGBvBRy2WPmbbOnlj4Ka-H0h75gOMQ6D033KbOw/viewform",
    sr: "https://docs.google.com/forms/d/e/1FAIpQLSdhBjdicLwC9R3hfnpPcI9tilqFAl5jC9nv5dYdR7WctCfMRg/viewform",
  },

  // "Add to Calendar" links (Google Calendar). Apple devices get the matching .ics file instead.
  calendarLinks: {
    en: "https://calendar.google.com/calendar/u/0/r/eventedit?text=Tina+%26+Ivan%27s+Wedding&dates=20270509T150000/20270510T000000&ctz=Europe/Belgrade&location=Vila+Jugovo+S,+Beogradski+put+bb,+Smederevo,+Serbia&details=We+hope+you+will+celebrate+this+day+with+us!%0A%0AWedding+Address:+Vila+Jugovo+S,+Smederevo,+Serbia%0AWedding+Date:+09.05.2027.%0AGuest+Arrival:+3:00+PM%0A%0AKindly+Respond+by+23rd+of+April+2027",
    sr: "https://calendar.google.com/calendar/u/0/r/eventedit?text=Tinino+i+Ivanovo+ven%C4%8Danje&dates=20270509T150000/20270510T000000&ctz=Europe/Belgrade&location=Vila+Jugovo+S,+Beogradski+put+bb,+Smederevo,+Serbia&details=Nadamo+se+da+%C4%87ete+ovaj+dan+proslaviti+sa+nama!%0A%0AAdresa+ven%C4%8Danja:+Vila+Jugovo+S,+Smederevo%0ADatum+ven%C4%8Danja:+09.05.2027.%0ADo%C4%8Dek+gostiju:+15:00%0A%0AMolimo+da+odgovorite+do+23.+Aprila+2027",
  },
};
