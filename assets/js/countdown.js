/* African Praise Festival: 1 October 2027, midnight Nigeria time (WAT). */
(() => {
  const target = new Date("2027-10-01T00:00:00+01:00").getTime();
  function update() {
    const ids = ["days","hours","minutes","seconds"];
    const nodes = ids.map(id => document.getElementById(id));
    if (nodes.some(node => !node)) return;
    let remaining = target - Date.now();
    if (remaining <= 0) {
      nodes.forEach(node => node.textContent = "0");
      const message = document.getElementById("festival-message");
      if (message) message.textContent = "Today is African Praise Festival! Let the celebration begin!";
      return;
    }
    const values = [
      Math.floor(remaining / 86400000),
      Math.floor((remaining % 86400000) / 3600000),
      Math.floor((remaining % 3600000) / 60000),
      Math.floor((remaining % 60000) / 1000)
    ];
    nodes.forEach((node,i) => node.textContent = values[i]);
  }
  update();
  setInterval(update,1000);
})();
