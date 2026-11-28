(() => {
  /* ---------- Always open at the top (hero) ---------- */
  // Browsers restore the old scroll position or jump to a #hash on load; the invitation should start on the hero.
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  window.scrollTo(0, 0);
  window.addEventListener("load", () => window.scrollTo(0, 0));

  // In-page links scroll smoothly without putting a #hash in the address bar.
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Add to calendar ---------- */
  // Apple devices open the .ics directly in Calendar; everyone else gets Google Calendar.
  const cal = document.getElementById("add-calendar");
  const isApple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
  if (cal && !isApple) {
    const p = new URLSearchParams({
      action: "TEMPLATE",
      text: "Tina & Ivan's Wedding",
      dates: "20270509T130000Z/20270509T220000Z",
      details: "We're getting married! Guest arrival 3:00 PM, ceremony 4:30 PM.",
      location: "Vila Jugovo S, Beogradski put bb, Smederevo, Serbia",
    });
    cal.href = "https://calendar.google.com/calendar/render?" + p.toString();
    cal.removeAttribute("download");
    cal.target = "_blank";
    cal.rel = "noopener";
  }

  /* ---------- RSVP dialog ---------- */
  const dialog = document.getElementById("rsvp-dialog");
  const form = document.getElementById("rsvp-form");
  const done = dialog.querySelector(".modal__done");
  const doneText = dialog.querySelector(".modal__done-text");
  const errorEl = form.querySelector(".form__error");
  const attendingBlock = form.querySelector(".form__attending");
  const submitBtn = form.querySelector(".form__submit");

  const openDialog = () => {
    form.hidden = false;
    done.hidden = true;
    errorEl.hidden = true;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    dialog.querySelector(".modal__title").focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
  };
  const closeDialog = () => {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  };

  document.querySelectorAll("[data-open-rsvp]").forEach((b) => b.addEventListener("click", openDialog));
  dialog.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeDialog));
  dialog.addEventListener("close", () => (document.body.style.overflow = ""));
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeDialog(); // click on backdrop
  });

  form.addEventListener("change", (e) => {
    if (e.target.name === "attending") attendingBlock.hidden = e.target.value !== "yes";
  });

  const showError = (msg) => {
    errorEl.textContent = msg;
    errorEl.hidden = false;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorEl.hidden = true;

    const fd = new FormData(form);
    if (fd.get("website")) return; // bot

    const name = String(fd.get("full_name") || "").trim();
    const attending = fd.get("attending");
    const nameInput = form.elements.full_name;
    nameInput.setAttribute("aria-invalid", name ? "false" : "true");
    if (!name) return showError("Please enter your name.");
    if (!attending) return showError("Please let us know if you will attend.");

    const yes = attending === "yes";
    const payload = {
      full_name: name,
      attending: yes,
      guests: yes ? Number(fd.get("guests") || 1) : 0,
      guest_names: yes ? String(fd.get("guest_names") || "").trim() || null : null,
      dietary: yes ? String(fd.get("dietary") || "").trim() || null : null,
      message: String(fd.get("message") || "").trim() || null,
    };

    const { supabaseUrl, supabaseKey } = window.WEDDING_CONFIG || {};
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    try {
      const res = await fetch(supabaseUrl + "/rest/v1/rsvps", {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("HTTP " + res.status + " " + (await res.text()));

      doneText.textContent = yes
        ? `We can't wait to celebrate with you, ${name.split(" ")[0]}!`
        : `We'll miss you, ${name.split(" ")[0]}. Thank you for letting us know.`;
      form.reset();
      attendingBlock.hidden = true;
      form.hidden = true;
      done.hidden = false;
    } catch (err) {
      console.error(err);
      showError("Something went wrong. Please try again, or contact us directly.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send RSVP";
    }
  });
})();
