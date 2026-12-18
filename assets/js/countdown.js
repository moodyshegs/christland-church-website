
/* CHRISTLAND AFRICAN PRAISE FESTIVAL COUNTDOWN */

(function () {
  // October 1, 2027 at midnight, Nigeria time (WAT).
  const festivalDate = new Date(
    "2027-10-01T00:00:00+01:00"
  ).getTime();

  function updateCountdown() {
    const days = document.getElementById("days");
    const hours = document.getElementById("hours");
    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");
    const message = document.getElementById("festival-message");

    // Do nothing on pages without the countdown.
    if (!days || !hours || !minutes || !seconds) return;

    const remaining = festivalDate - Date.now();

    if (remaining <= 0) {
      days.textContent = "0";
      hours.textContent = "0";
      minutes.textContent = "0";
      seconds.textContent = "0";

      if (message) {
        message.textContent =
          "Today is African Praise Festival! Let the celebration begin!";
      }

      return;
    }

    days.textContent = Math.floor(remaining / 86400000);
    hours.textContent = Math.floor(
      (remaining % 86400000) / 3600000
    );
    minutes.textContent = Math.floor(
      (remaining % 3600000) / 60000
    );
    seconds.textContent = Math.floor(
      (remaining % 60000) / 1000
    );
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
})();
