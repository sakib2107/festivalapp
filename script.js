import { db } from "./firebase-config.js";

import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let countryChart;
let categoryChart;
let stateChart;

async function loadDashboard() {

  try {

    const snapshot = await getDocs(
      collection(db, "visitors")
    );

    const visitors = [];

    snapshot.forEach((doc) => {

      if (doc.id === "visitors") return;

      visitors.push({
        id: doc.id,
        ...doc.data()
      });
    });

    // =====================
    // SEARCH
    // =====================

    const searchBtn =
      document.getElementById(
        "searchBtn"
      );

    if (searchBtn) {

      searchBtn.onclick = () => {

        const searchId =
          document
            .getElementById(
              "searchInput"
            )
            .value
            .trim();

        const visitor =
          visitors.find(
            (v) =>
              (v.visitorId || v.id)
              === searchId
          );

        const result =
          document.getElementById(
            "searchResult"
          );

        if (!visitor) {

          result.innerHTML =
            "<p>Visitor not found</p>";

          return;
        }

        result.innerHTML = `
          <p><strong>ID:</strong>
          ${visitor.visitorId || visitor.id}</p>

          <p><strong>Country:</strong>
          ${visitor.country || "-"}</p>

          <p><strong>State:</strong>
          ${visitor.state || visitor.department || "-"}</p>

          <p><strong>Category:</strong>
          ${visitor.category || "-"}</p>

          <p><strong>Checked In:</strong>
          ${visitor.isCheckedIn ? "Yes" : "No"}</p>
        `;
      };
    }

    // =====================
    // SUMMARY
    // =====================

    const countries =
      new Set();

    const states =
      new Set();

    let local = 0;
    let international = 0;

    let checkedIn = 0;

    visitors.forEach((v) => {

      if (v.country)
        countries.add(v.country);

      const state =
        v.state ||
        v.department;

      if (state)
        states.add(state);

      if (
        v.country &&
        v.country.toLowerCase() ===
        "colombia"
      ) {
        local++;
      } else {
        international++;
      }

      if (
        v.isCheckedIn === true
      ) {
        checkedIn++;
      }

    });

    const notCheckedIn =
      visitors.length - checkedIn;

    const attendanceRate =
      visitors.length > 0
      ? (
        checkedIn /
        visitors.length *
        100
      ).toFixed(1)
      : 0;

    const setValue =
      (id, value) => {

      const el =
        document.getElementById(id);

      if (el)
        el.innerText = value;
    };

    setValue(
      "totalVisitors",
      visitors.length
    );

    setValue(
      "totalCountries",
      countries.size
    );

    setValue(
      "totalStates",
      states.size
    );

    setValue(
      "localVisitors",
      local
    );

    setValue(
      "internationalVisitors",
      international
    );

    setValue(
      "checkedInVisitors",
      checkedIn
    );

    setValue(
      "notCheckedInVisitors",
      notCheckedIn
    );

    setValue(
      "attendanceRate",
      attendanceRate + "%"
    );    // =====================
    // COUNTRY COUNTS
    // =====================

    const countryCounts = {};

    visitors.forEach((v) => {

      const country =
        v.country || "Unknown";

      countryCounts[country] =
        (countryCounts[country] || 0) + 1;
    });

    const countryTable =
      document.getElementById(
        "countryTableBody"
      );

    if (countryTable) {

      countryTable.innerHTML = "";

      Object.entries(countryCounts)
        .sort((a, b) => b[1] - a[1])
        .forEach(
          ([country, count]) => {

            countryTable.innerHTML += `
              <tr>
                <td>${country}</td>
                <td>${count}</td>
              </tr>
            `;
          }
        );
    }

    // =====================
    // CATEGORY COUNTS
    // =====================

    const categoryCounts = {};

    visitors.forEach((v) => {

      const category =
        v.category || "Unknown";

      categoryCounts[category] =
        (categoryCounts[category] || 0) + 1;
    });

    const categoryTable =
      document.getElementById(
        "categoryTableBody"
      );

    if (categoryTable) {

      categoryTable.innerHTML = "";

      Object.entries(categoryCounts)
        .sort((a, b) => b[1] - a[1])
        .forEach(
          ([category, count]) => {

            categoryTable.innerHTML += `
              <tr>
                <td>${category}</td>
                <td>${count}</td>
              </tr>
            `;
          }
        );
    }

    // =====================
    // STATE COUNTS
    // =====================

    const stateCounts = {};

    visitors.forEach((v) => {

      const state =
        v.state ||
        v.department ||
        "Unknown";

      stateCounts[state] =
        (stateCounts[state] || 0) + 1;
    });

    const stateTable =
      document.getElementById(
        "departmentTableBody"
      );

    if (stateTable) {

      stateTable.innerHTML = "";

      Object.entries(stateCounts)
        .sort((a, b) => b[1] - a[1])
        .forEach(
          ([state, count]) => {

            stateTable.innerHTML += `
              <tr>
                <td>${state}</td>
                <td>${count}</td>
              </tr>
            `;
          }
        );
    }

    // =====================
    // RECENT VISITORS
    // =====================

    const visitorTable =
      document.getElementById(
        "visitorTableBody"
      );

    if (visitorTable) {

      visitorTable.innerHTML = "";

      visitors
        .sort((a, b) => {

          const dateA =
            a.registeredAt?.seconds || 0;

          const dateB =
            b.registeredAt?.seconds || 0;

          return dateB - dateA;
        })
        .forEach((visitor) => {

          visitorTable.innerHTML += `
            <tr>
              <td>${visitor.visitorId || visitor.id}</td>
              <td>${visitor.country || "-"}</td>
              <td>${visitor.category || "-"}</td>
              <td>
                ${
                  visitor.isCheckedIn
                    ? "✅ Checked In"
                    : "❌ Not Checked In"
                }
              </td>
            </tr>
          `;
        });
    }

    // ==// =====================
// ATTENDANCE TABLE
// =====================

const attendanceTable =
  document.getElementById(
    "attendanceTableBody"
  );

if (attendanceTable) {

  attendanceTable.innerHTML = "";

  visitors
    .filter(
      (v) =>
        v.isCheckedIn === true
    )
    .sort((a, b) => {

      const dateA =
        a.lastCheckInAt?.seconds || 0;

      const dateB =
        b.lastCheckInAt?.seconds || 0;

      return dateB - dateA;
    })
    .forEach((visitor) => {

      let checkInTime = "-";

      if (
        visitor.lastCheckInAt &&
        visitor.lastCheckInAt.seconds
      ) {

        checkInTime =
          new Date(
            visitor.lastCheckInAt.seconds *
            1000
          ).toLocaleString();
      }

      attendanceTable.innerHTML += `
        <tr>
          <td>
            ${visitor.visitorId || visitor.id}
          </td>

          <td>
            ${visitor.country || "-"}
          </td>

          <td>
            ${visitor.category || "-"}
          </td>

          <td>
            ${checkInTime}
          </td>
        </tr>
      `;
    });
}
    // COUNTRY CHART
    // =====================

    const countryCanvas =
      document.getElementById(
        "countryChart"
      );

    if (countryCanvas) {

      if (countryChart) {
        countryChart.destroy();
      }

      countryChart = new Chart(
        countryCanvas,
        {
          type: "pie",
          data: {
            labels:
              Object.keys(
                countryCounts
              ),
            datasets: [
              {
                data:
                  Object.values(
                    countryCounts
                  )
              }
            ]
          }
        }
      );
    }

    // =====================
    // CATEGORY CHART
    // =====================

    const categoryCanvas =
      document.getElementById(
        "categoryChart"
      );

    if (categoryCanvas) {

      if (categoryChart) {
        categoryChart.destroy();
      }

      categoryChart = new Chart(
        categoryCanvas,
        {
          type: "pie",
          data: {
            labels:
              Object.keys(
                categoryCounts
              ),
            datasets: [
              {
                data:
                  Object.values(
                    categoryCounts
                  )
              }
            ]
          }
        }
      );
    }

    // =====================
    // STATE CHART
    // =====================

    const stateCanvas =
      document.getElementById(
        "departmentChart"
      );

    if (
      stateCanvas &&
      Object.keys(stateCounts).length > 0
    ) {

      if (stateChart) {
        stateChart.destroy();
      }

      stateChart = new Chart(
        stateCanvas,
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
          }
        }
      );
    }

  } catch (e) {

    console.error(
      "Dashboard Error:",
      e
    );
  }
}

// =====================
// EXPORT CSV
// =====================
const exportBtn =
document.getElementById(
"exportBtn"
);

if (exportBtn) {

exportBtn.onclick =
async () => {


  const snapshot =
    await getDocs(
      collection(
        db,
        "visitors"
      )
    );

  let csv =
"Visitor ID,Country,State,Department,Category,Checked In,Registration Time,Last Check-in Time\n";

snapshot.forEach((doc) => {

  const v = doc.data();

  const registrationTime =
    v.registeredAt
      ? new Date(
          v.registeredAt.seconds * 1000
        ).toLocaleString()
      : "";

  const checkInTime =
    v.isCheckedIn &&
    v.lastCheckInAt
      ? new Date(
          v.lastCheckInAt.seconds * 1000
        ).toLocaleString()
      : "";

  csv +=
`${v.visitorId || doc.id},${v.country || ""},${v.state || ""},${v.department || ""},${v.category || ""},${v.isCheckedIn ? "Yes" : "No"},"${registrationTime}","${checkInTime}"\n`;

});

  const blob =
    new Blob(
      [csv],
      {
        type: "text/csv"
      }
    );

  const url =
    URL.createObjectURL(
      blob
    );

  const a =
    document.createElement(
      "a"
    );

  a.href = url;
  a.download =
    "festival_visitors.csv";

  a.click();
};


}

loadDashboard();
