/* Language: English (default, written in index.html) and Serbian.
   Choose with ?lang=sr / ?lang=en, the /sr or /en address, the EN|SR switch, or the browser language. */
(() => {
  const SR = {
    kicker: "Venčanje",
    heroName1: "Tine",
    and: "i",
    heroName2: "Ivana",
    place: "VILA JUGOVO S<br>SMEDEREVO, SRBIJA",
    more: "JOŠ",
    welcome: "Dobro došli",
    families: "Zajedno sa porodicama",
    welcome1: "pozivaju Vas da prisustvujete trenutku kada će jedno drugom izgovoriti bračne zavete.",
    welcome2: "Dođite da zajedno proslavimo naš poseban dan, uz mnogo ljubavi, radosti i veselja.",
    ceremonyTitle: "Ceremonija i prijem gostiju",
    venueDate: "Nedelja, 9. Maj, 2027.<br>15:00",
    openMaps: "Otvori na Mapi",
    addCal: "Dodaj u Kalendar",
    programSub: "Ovo će biti raspored dana",
    p_arrival: "Dolazak gostiju", t_arrival: "15:00",
    p_cocktail: "Koktel doček", t_cocktail: "15:00 - 16:30",
    p_ceremony: "Ceremonija", t_ceremony: "16:30",
    p_photo: "Slikanje sa gostima", t_photo: "17:00",
    p_dance: "Prvi ples", t_dance: "18:00",
    p_toast: "Zdravica", t_toast: "19:00",
    p_cake: "Torta", t_cake: "21:00",
    dressTitle: "Pravilo oblačenja",
    formal: "FORMALNO",
    dressText: "Molimo Vas da se obučete svečano: gospoda u formalnom odelu, a dame u elegantnim haljinama.",
    giftsTitle: "Pokloni",
    giftsLead: "Vaše prisustvo nam najviše znači!",
    giftsText: "Ukoliko želite da nas podržite, mali doprinos našoj zajedničkoj budućnosti bi nam mnogo značio. Na mestu održavanja proslave biće postavljena kutija za Vaše koverte.",
    travelTitle: "Smeštaj",
    recBelgrade: "Naša preporuka za Beograd",
    recSmederevo: "Naša preporuka za Smederevo",
    rsvpTitle: "Potvrda dolaska",
    rsvpText: "Voleli bismo da znamo da li ćete nam se pridružiti u proslavi ovog posebnog dana.",
    rsvpDeadline: "Molimo vas da nam odgovorite najkasnije do 23. aprila 2027.",
    rsvpBtn: "Potvrdi Dolazak",
    endTitle: 'Najlepše uspomene stvaramo<br class="mbr"> sa ljudima<br class="mbr"> koje volimo.',
    endText: "Zato nam je posebno drago što ćemo ovaj dan podeliti baš sa Vama.<br>Vidimo se uskoro!",
    // RSVP dialog
    fName: "Ime i prezime *",
    fAttend: "Da li dolazite? *",
    fYes: "Sa radošću dolazim",
    fNo: "Nažalost, ne mogu da dođem",
    fGuests: "Broj osoba (uključujući Vas)",
    fGuestNames: "Imena Vaših pratilaca",
    fDiet: "Posebna ishrana",
    fMsg: "Poruka za mladence",
    thanks: "Hvala!",
    closeBtn: "Zatvori",
  };
  const SR_ATTR = { close: "Zatvori", phGuests: "npr. Ana Petrović", phDiet: "Vegetarijanska, alergije…" };

  // Strings used from script.js
  const MSG = {
    en: {
      title: "Tina & Ivan · 09.05.2027.",
      sending: "Sending…",
      errName: "Please enter your name.",
      errAttend: "Please let us know if you will attend.",
      errSend: "Something went wrong. Please try again, or contact us directly.",
      doneYes: (n) => `We can't wait to celebrate with you, ${n}!`,
      doneNo: (n) => `We'll miss you, ${n}. Thank you for letting us know.`,
      calText: "Tina & Ivan's Wedding",
      calDetails: "We're getting married! Guest arrival 3:00 PM, ceremony 4:30 PM.",
      calLocation: "Vila Jugovo S, Beogradski put bb, Smederevo, Serbia",
      ics: "assets/wedding.ics",
    },
    sr: {
      title: "Venčanje Tine i Ivana · 09.05.2027.",
      sending: "Šalje se…",
      errName: "Molimo Vas da unesete ime i prezime.",
      errAttend: "Molimo Vas da označite da li dolazite.",
      errSend: "Došlo je do greške. Pokušajte ponovo ili nas kontaktirajte direktno.",
      doneYes: (n) => `Jedva čekamo da slavimo sa Vama, ${n}!`,
      doneNo: (n) => `Nedostajaćete nam, ${n}. Hvala što ste nam javili.`,
      calText: "Venčanje Tine i Ivana",
      calDetails: "Venčavamo se! Dolazak gostiju u 15:00, ceremonija u 16:30.",
      calLocation: "Vila Jugovo S, Beogradski put bb, Smederevo, Srbija",
      ics: "assets/wedding-sr.ics",
    },
  };

  const EN = {};      // original English HTML, captured before the first switch
  const EN_ATTR = {};

  const detect = () => {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "sr" || q === "en") return q;
    const path = location.pathname.replace(/\/+$/, "").split("/").pop();
    if (path === "sr" || path === "en") return path;
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "sr" || saved === "en") return saved;
    } catch (e) {}
    const langs = navigator.languages || [navigator.language || ""];
    return langs.some((l) => /^(sr|hr|bs|sh|cnr|me)\b/i.test(l)) ? "sr" : "en";
  };

  const apply = (lang) => {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (!(k in EN)) EN[k] = el.innerHTML;
      el.innerHTML = lang === "sr" && k in SR ? SR[k] : EN[k];
    });
    document.querySelectorAll("[data-i18n-ph],[data-i18n-aria]").forEach((el) => {
      const [k, attr] = el.dataset.i18nPh ? [el.dataset.i18nPh, "placeholder"] : [el.dataset.i18nAria, "aria-label"];
      if (!(k in EN_ATTR)) EN_ATTR[k] = el.getAttribute(attr);
      el.setAttribute(attr, lang === "sr" ? SR_ATTR[k] : EN_ATTR[k]);
    });
    document.documentElement.lang = lang;
    document.title = MSG[lang].title;
    document.querySelectorAll(".lang a").forEach((a) => a.setAttribute("aria-current", String(a.dataset.lang === lang)));
    window.WEDDING_LANG = lang;
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  };

  window.WEDDING_MSG = (key) => MSG[window.WEDDING_LANG || "en"][key];

  document.querySelectorAll(".lang a").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const lang = a.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (err) {}
      apply(lang);
      if (/^https?:$/.test(location.protocol)) history.replaceState(null, "", "/" + lang);
    })
  );

  apply(detect());
})();
