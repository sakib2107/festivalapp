import { db } from "./firebase-config.js";

import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let trendChart;

async function loadTrends() {

  try {

    const snapshot =
      await getDocs(
        collection(
          db,
          "visitors"
        )
      );

    const visitors = [];

    snapshot.forEach((doc) => {

      if (doc.id === "visitors")
        return;

      visitors.push({
        id: doc.id,
        ...doc.data()
      });
    });

    // =====================
    // GROUP BY DATE
    // =====================

    const dailyCounts = {};

    visitors.forEach((visitor) => {

      if (!visitor.registeredAt)
        return;

      const date =
        new Date(
          visitor.registeredAt.seconds *
          1000
        );

      const formattedDate =
        date.toLocaleDateString();

      dailyCounts[
        formattedDate
      ] =
        (
          dailyCounts[
            formattedDate
          ] || 0
        ) + 1;
    });

    // =====================
    // SUMMARY
    // =====================

    const totalDays =
      Object.keys(
        dailyCounts
      ).length;

    const totalVisitors =
      visitors.length;

    const daysElement =
      document.getElementById(
        "totalDays"
      );

    if (daysElement) {
      daysElement.innerText =
        totalDays;
    }

    const visitorElement =
      document.getElementById(
        "trendVisitors"
      );

    if (visitorElement) {
      visitorElement.innerText =
        totalVisitors;
    }

    // =====================
    // TABLE
    // =====================

    const tableBody =
      document.getElementById(
        "trendTableBody"
      );

    if (tableBody) {

      tableBody.innerHTML = "";

      Object.entries(
        dailyCounts
      )
      .sort((a,b)=>{

        return (
          new Date(a[0]) -
          new Date(b[0])
        );

      })
      .forEach(
        ([date,count]) => {

          tableBody.innerHTML += `
            <tr>
              <td>${date}</td>
              <td>${count}</td>
            </tr>
          `;
        }
      );
    }

    // =====================
    // CHART
    // =====================

    const chartCanvas =
      document.getElementById(
        "trendChart"
      );

    if (chartCanvas) {

      if (trendChart) {
        trendChart.destroy();
      }

      trendChart =
        new Chart(
          chartCanvas,
          {
            type: "line",

            data: {

              labels:
                Object.keys(
                  dailyCounts
                ),

              datasets: [
                {
                  label:
                    "Registrations",

                  data:
                    Object.values(
                      dailyCounts
                    ),

                  tension: 0.3
                }
              ]
            },

            options: {

              responsive: true,

              plugins: {

                legend: {
                  display: true
                }
              }
            }
          }
        );
    }

  } catch (e) {

    console.error(
      "Trend Error:",
      e
    );
  }
}

loadTrends();

