/* ==========================================================================
   Path of Grace · Türchen-Seite
   Rendert ein einzelnes Türchen aus doors.js (via einzigartigem token=<slug>).
   ========================================================================== */

(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const pad = (n) => String(n).padStart(2, "0");

  const DOORS = window.ADVENT_DOORS || [];
  const WEEKDAYS_LONG = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  const MONTHS = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];

  function fullDate(day) {
    const d = new Date(Date.UTC(2026, 11, day));
    return `${WEEKDAYS_LONG[d.getUTCDay()]}, ${day}. ${MONTHS[11]} 2026`;
  }

  const params = new URLSearchParams(window.location.search);
  const pathSegment = window.location.pathname.replace(/\/+$/, "").split("/").pop();
  const token = (params.get("token") || params.get("slug") || (pathSegment && pathSegment !== "tuer.html" && pathSegment !== "tuer" ? pathSegment : "")).trim().toLowerCase();
  const doorData = DOORS.find((d) => d.slug === token);
  const nr = doorData ? doorData.day : NaN;

  const eyebrow = $("#doorEyebrowText");
  const heading = $("#doorHeading");
  const dateEl = $("#doorDate");
  const stage = $("#doorStage");
  const error = $("#doorError");

  function showMissing() {
    if (eyebrow) eyebrow.textContent = "Türchen";
    if (heading) heading.textContent = "Dieses Türchen gibt es nicht.";
    if (dateEl) dateEl.textContent = "Der Link ist unvollständig oder dieses Türchen existiert nicht.";
    if (stage) stage.hidden = true;
    if (error) error.hidden = false;
    document.title = "Türchen nicht gefunden | Path of Grace";
  }

  /* Das Türchen existiert, aber das Player-Skript ist noch nicht da.
     Niemals "gibt es nicht" zeigen, solange nur das Laden hakt. */
  function showWaiting() {
    if (eyebrow) eyebrow.textContent = doorData ? `Türchen ${pad(nr)}` : "Türchen";
    if (heading) heading.textContent = "Einen Moment – dein Türchen öffnet sich gleich.";
    if (dateEl) dateEl.textContent = "Das Audio wird geladen. Falls nichts passiert, lade die Seite bitte neu.";
    if (stage) stage.hidden = true;
    if (error) error.hidden = true;
    if (doorData) document.title = `Türchen ${pad(nr)} – ${doorData.title} | Path of Grace`;
  }

  if (!doorData || !nr || nr < 1 || nr > 24) {
    showMissing();
    return;
  }

  function start() {
    document.title = `Türchen ${pad(nr)} – ${doorData.title} | Path of Grace`;
    if (eyebrow) eyebrow.textContent = `Türchen ${pad(nr)}`;
    if (heading) heading.textContent = `Türchen ${pad(nr)}`;
    if (dateEl) dateEl.textContent = fullDate(nr);
    if (stage) stage.hidden = false;
    if (error) error.hidden = true;

    const doorButton = $("#doorButton");
    if (doorButton) doorButton.setAttribute("aria-label", `Türchen ${pad(nr)} öffnen`);

    const reveal = window.AdventReveal.create({
      doorEl: doorButton,
      numEl: $("#doorNum"),
      typeEl: $("#doorType"),
      cardDateEl: $("#doorCardDate"),
      envelopeEl: $("#doorEnvelope"),
      contentEl: $("#doorContent"),
      sparklesEl: $("#doorSparkles"),
      confettiEl: $("#doorConfetti"),
      actionsEl: $("#doorActions"),
      downloadEl: $("#doorDownload")
    });

    reveal.setDoor(doorData);
    if (doorButton) doorButton.addEventListener("click", () => reveal.open());
  }

  if (window.AdventReveal) {
    start();
    return;
  }

  showWaiting();
  let tries = 0;
  const timer = window.setInterval(() => {
    tries += 1;
    if (window.AdventReveal) {
      window.clearInterval(timer);
      start();
      return;
    }
    if (tries >= 40) {
      window.clearInterval(timer);
      if (heading) heading.textContent = "Das Türchen konnte nicht geladen werden.";
      if (dateEl) dateEl.textContent = "Bitte lade die Seite neu – der Link selbst ist in Ordnung.";
    }
  }, 250);
})();
