console.log("States JS Running");

import { db } from "./firebase-config.js";

import {
collection,
getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let stateChart = null;

async function loadStates() {

try {


const snapshot = await getDocs(
  collection(db, "visitors")
);

const stateCounts = {};

snapshot.forEach((doc) => {

  const visitor = doc.data();

  const state =
    visitor.state
      ? visitor.state.trim()
      : "";

  if (state !== "") {

    stateCounts[state] =
      (stateCounts[state] || 0) + 1;

  }

});

const table =
  document.getElementById(
    "stateTableBody"
  );

if (table) {

  table.innerHTML = "";

  Object.entries(stateCounts)
    .sort((a, b) => b[1] - a[1])
    .forEach(([state, count]) => {

      const row =
        document.createElement("tr");

      row.innerHTML =
        "<td>" + state + "</td>" +
        "<td>" + count + "</td>";

      table.appendChild(row);

    });

}

const chartCanvas =
  document.getElementById(
    "stateChart"
  );

if (
  chartCanvas &&
  typeof Chart !== "undefined"
) {

  if (stateChart) {
    stateChart.destroy();
  }

  stateChart = new Chart(
    chartCanvas,
    {
      type: "pie",
      data: {
        labels:
          Object.keys(
            stateCounts
          ),
        datasets: [
          {
            data:
              Object.values(
                stateCounts
              )
          }
        ]
      },
      options: {
        responsive: true
      }
    }
  );

}


} catch (error) {


console.error(
  "States Error:",
  error
);


}

}

loadStates();
