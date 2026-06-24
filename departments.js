console.log("Departments JS Running");

import { db } from "./firebase-config.js";

import {
collection,
getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let departmentChart = null;

async function loadDepartments() {
try {


const snapshot = await getDocs(
  collection(db, "visitors")
);

const departmentCounts = {};

let colombiaVisitors = 0;

snapshot.forEach((doc) => {

  const visitor = doc.data();

  const department =
    visitor.department
      ? visitor.department.trim()
      : "";

  if (department !== "") {

    colombiaVisitors++;

    departmentCounts[department] =
      (departmentCounts[department] || 0) + 1;
  }

});

// SUMMARY

const totalDepartmentsEl =
  document.getElementById(
    "totalDepartments"
  );

const colombiaVisitorsEl =
  document.getElementById(
    "colombiaVisitors"
  );

if (totalDepartmentsEl) {
  totalDepartmentsEl.innerText =
    Object.keys(
      departmentCounts
    ).length;
}

if (colombiaVisitorsEl) {
  colombiaVisitorsEl.innerText =
    colombiaVisitors;
}

// TABLE

const table =
  document.getElementById(
    "departmentTableBody"
  );

if (table) {

  table.innerHTML = "";

  Object.entries(
    departmentCounts
  )
  .sort((a, b) => b[1] - a[1])
  .forEach(
    ([department, count]) => {

      const row =
        document.createElement("tr");

      row.innerHTML =
        "<td>" +
        department +
        "</td><td>" +
        count +
        "</td>";

      table.appendChild(row);

    }
  );
}

// CHART

const chartCanvas =
  document.getElementById(
    "departmentChart"
  );

if (
  chartCanvas &&
  typeof Chart !== "undefined"
) {

  if (departmentChart) {
    departmentChart.destroy();
  }

  departmentChart =
    new Chart(
      chartCanvas,
      {
        type: "pie",
        data: {
          labels:
            Object.keys(
              departmentCounts
            ),
          datasets: [
            {
              data:
                Object.values(
                  departmentCounts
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
  "Departments Error:",
  error
);


}
}

loadDepartments(); 
