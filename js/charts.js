(() => {
  const COLORS = {
    bench2drive: "#89b4e5",
    valid: "#00B000",
    non_functional: "#D32F2F",
    safe_collected: "#FFC107",
    failure: "#BA68C8",
    safe_omitted: "#F0A202",
  };

  const seriesMeta = [
    { key: "bench2drive", label: "Bench2Drive dataset", color: COLORS.bench2drive, stack: "bench" },
    { key: "valid", label: "Valid", color: COLORS.valid, stack: "expert" },
    { key: "non_functional", label: "Non-functional", color: COLORS.non_functional, stack: "expert" },
    { key: "safe_collected", label: "Safe but unsuccessful (collected)", color: COLORS.safe_collected, stack: "expert" },
    { key: "failure", label: "Failure", color: COLORS.failure, stack: "expert" },
    { key: "safe_omitted", label: "Safe but unsuccessful (omitted)", color: COLORS.safe_omitted, stack: "expert" },
  ];

  const tooltipStyle = {
    backgroundColor: "rgba(21, 32, 43, 0.92)",
    titleFont: { size: 14, weight: "600" },
    bodyFont: { size: 13 },
    padding: 12,
    cornerRadius: 8,
  };

  // Embedded for anonymous.4open.science CSP sandbox (fetch is blocked without allow-same-origin).
  const EMBEDDED_DATA = {"totals": {"bench2drive": 8930, "expert": 1125}, "scenarios": [{"scenario": "Accident", "bench2drive": 2.475, "valid": 2.222, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 221, "valid": 25, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "AccidentTwoWays", "bench2drive": 2.24, "valid": 2.222, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 200, "valid": 25, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "BlockedIntersection", "bench2drive": 4.054, "valid": 0.8, "non_functional": 0.8, "safe_collected": 0.267, "failure": 0.0, "safe_omitted": 2.133, "counts": {"bench2drive": 362, "valid": 9, "non_functional": 9, "safe_collected": 3, "failure": 0, "safe_omitted": 24}}, {"scenario": "ConstructionObstacle", "bench2drive": 4.054, "valid": 2.4, "non_functional": 0.0, "safe_collected": 0.178, "failure": 0.0, "safe_omitted": 1.422, "counts": {"bench2drive": 362, "valid": 27, "non_functional": 0, "safe_collected": 2, "failure": 0, "safe_omitted": 16}}, {"scenario": "ConstructionObstacleTwoWays", "bench2drive": 1.68, "valid": 1.778, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 150, "valid": 20, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "ControlLoss", "bench2drive": 2.24, "valid": 0.0, "non_functional": 0.0, "safe_collected": 0.0, "failure": 2.222, "safe_omitted": 0.0, "counts": {"bench2drive": 200, "valid": 0, "non_functional": 0, "safe_collected": 0, "failure": 25, "safe_omitted": 0}}, {"scenario": "CrossingBicycleFlow", "bench2drive": 1.68, "valid": 0.711, "non_functional": 0.0, "safe_collected": 0.0, "failure": 1.067, "safe_omitted": 0.0, "counts": {"bench2drive": 150, "valid": 8, "non_functional": 0, "safe_collected": 0, "failure": 12, "safe_omitted": 0}}, {"scenario": "DynamicObjectCrossing", "bench2drive": 4.591, "valid": 4.444, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 410, "valid": 50, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "EnterActorFlow", "bench2drive": 6.853, "valid": 1.244, "non_functional": 0.0, "safe_collected": 0.356, "failure": 0.0, "safe_omitted": 4.622, "counts": {"bench2drive": 612, "valid": 14, "non_functional": 0, "safe_collected": 4, "failure": 0, "safe_omitted": 52}}, {"scenario": "HardBreakRoute", "bench2drive": 6.013, "valid": 5.778, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 537, "valid": 65, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "HazardAtSideLane", "bench2drive": 1.12, "valid": 1.333, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 100, "valid": 15, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "HazardAtSideLaneTwoWays", "bench2drive": 5.789, "valid": 5.333, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 517, "valid": 60, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "HighwayCutIn", "bench2drive": 1.669, "valid": 1.778, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 149, "valid": 20, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "HighwayExit", "bench2drive": 1.198, "valid": 0.267, "non_functional": 0.8, "safe_collected": 0.089, "failure": 0.0, "safe_omitted": 0.178, "counts": {"bench2drive": 107, "valid": 3, "non_functional": 9, "safe_collected": 1, "failure": 0, "safe_omitted": 2}}, {"scenario": "InterurbanActorFlow", "bench2drive": 0.851, "valid": 0.178, "non_functional": 0.711, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 76, "valid": 2, "non_functional": 8, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "InterurbanAdvancedActorFlow", "bench2drive": 0.56, "valid": 0.356, "non_functional": 0.533, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 50, "valid": 4, "non_functional": 6, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "InvadingTurn", "bench2drive": 0.426, "valid": 0.267, "non_functional": 0.089, "safe_collected": 0.0, "failure": 0.089, "safe_omitted": 0.0, "counts": {"bench2drive": 38, "valid": 3, "non_functional": 1, "safe_collected": 0, "failure": 1, "safe_omitted": 0}}, {"scenario": "LaneChange", "bench2drive": 0.582, "valid": 0.0, "non_functional": 0.178, "safe_collected": 0.711, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 52, "valid": 0, "non_functional": 2, "safe_collected": 8, "failure": 0, "safe_omitted": 0}}, {"scenario": "MergerIntoSlowTraffic", "bench2drive": 0.336, "valid": 0.178, "non_functional": 0.267, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 30, "valid": 2, "non_functional": 3, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "MergerIntoSlowTrafficV2", "bench2drive": 0.56, "valid": 0.0, "non_functional": 0.444, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 50, "valid": 0, "non_functional": 5, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "NoScenario", "bench2drive": 2.24, "valid": 2.222, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 200, "valid": 25, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "NonSignalizedJunctionLeftTurn", "bench2drive": 1.075, "valid": 0.533, "non_functional": 0.0, "safe_collected": 0.267, "failure": 0.0, "safe_omitted": 0.533, "counts": {"bench2drive": 96, "valid": 6, "non_functional": 0, "safe_collected": 3, "failure": 0, "safe_omitted": 6}}, {"scenario": "NonSignalizedJunctionLeftTurnEnterFlow", "bench2drive": 1.131, "valid": 0.0, "non_functional": 0.0, "safe_collected": 0.444, "failure": 0.0, "safe_omitted": 0.889, "counts": {"bench2drive": 101, "valid": 0, "non_functional": 0, "safe_collected": 5, "failure": 0, "safe_omitted": 10}}, {"scenario": "NonSignalizedJunctionRightTurn", "bench2drive": 0.739, "valid": 0.356, "non_functional": 0.0, "safe_collected": 0.267, "failure": 0.0, "safe_omitted": 0.267, "counts": {"bench2drive": 66, "valid": 4, "non_functional": 0, "safe_collected": 3, "failure": 0, "safe_omitted": 3}}, {"scenario": "OppositeVehicleRunningRedLight", "bench2drive": 4.815, "valid": 3.556, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.889, "safe_omitted": 0.0, "counts": {"bench2drive": 430, "valid": 40, "non_functional": 0, "safe_collected": 0, "failure": 10, "safe_omitted": 0}}, {"scenario": "OppositeVehicleTakingPriority", "bench2drive": 1.12, "valid": 1.067, "non_functional": 0.0, "safe_collected": 0.089, "failure": 0.0, "safe_omitted": 0.178, "counts": {"bench2drive": 100, "valid": 12, "non_functional": 0, "safe_collected": 1, "failure": 0, "safe_omitted": 2}}, {"scenario": "ParkedObstacle", "bench2drive": 2.217, "valid": 2.222, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 198, "valid": 25, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "ParkedObstacleTwoWays", "bench2drive": 1.321, "valid": 1.333, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 118, "valid": 15, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "ParkingCrossingPedestrian", "bench2drive": 1.68, "valid": 1.778, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 150, "valid": 20, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "ParkingCutIn", "bench2drive": 1.613, "valid": 1.778, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 144, "valid": 20, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "ParkingExit", "bench2drive": 1.355, "valid": 0.0, "non_functional": 1.333, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 121, "valid": 0, "non_functional": 15, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "PedestrianCrossing", "bench2drive": 2.016, "valid": 1.333, "non_functional": 0.889, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 180, "valid": 15, "non_functional": 10, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "SignalizedJunctionLeftTurn", "bench2drive": 1.657, "valid": 0.0, "non_functional": 0.0, "safe_collected": 0.444, "failure": 0.0, "safe_omitted": 1.333, "counts": {"bench2drive": 148, "valid": 0, "non_functional": 0, "safe_collected": 5, "failure": 0, "safe_omitted": 15}}, {"scenario": "SignalizedJunctionLeftTurnEnterFlow", "bench2drive": 1.344, "valid": 0.0, "non_functional": 0.0, "safe_collected": 0.444, "failure": 0.0, "safe_omitted": 0.889, "counts": {"bench2drive": 120, "valid": 0, "non_functional": 0, "safe_collected": 5, "failure": 0, "safe_omitted": 10}}, {"scenario": "SignalizedJunctionRightTurn", "bench2drive": 3.404, "valid": 1.244, "non_functional": 0.0, "safe_collected": 0.267, "failure": 0.0, "safe_omitted": 1.6, "counts": {"bench2drive": 304, "valid": 14, "non_functional": 0, "safe_collected": 3, "failure": 0, "safe_omitted": 18}}, {"scenario": "StaticCutIn", "bench2drive": 5.51, "valid": 5.333, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 492, "valid": 60, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "T-junction", "bench2drive": 1.825, "valid": 1.422, "non_functional": 0.356, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 163, "valid": 16, "non_functional": 4, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "VanillaNonSignalizedTurn", "bench2drive": 0.515, "valid": 0.889, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 46, "valid": 10, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "VanillaNonSignalizedTurnEncounterStopsign", "bench2drive": 0.56, "valid": 0.889, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 50, "valid": 10, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "VanillaSignalizedTurnEncounterGreenLight", "bench2drive": 4.49, "valid": 4.0, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 401, "valid": 45, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "VanillaSignalizedTurnEncounterRedLight", "bench2drive": 2.867, "valid": 2.222, "non_functional": 0.444, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 256, "valid": 25, "non_functional": 5, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "VehicleOpensDoorTwoWays", "bench2drive": 1.12, "valid": 1.333, "non_functional": 0.0, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 100, "valid": 15, "non_functional": 0, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "VehicleTurningRoute", "bench2drive": 1.12, "valid": 1.067, "non_functional": 0.267, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 100, "valid": 12, "non_functional": 3, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "VehicleTurningRoutePedestrian", "bench2drive": 4.412, "valid": 2.4, "non_functional": 1.6, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 394, "valid": 27, "non_functional": 18, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}, {"scenario": "YieldToEmergencyVehicle", "bench2drive": 0.885, "valid": 0.0, "non_functional": 0.889, "safe_collected": 0.0, "failure": 0.0, "safe_omitted": 0.0, "counts": {"bench2drive": 79, "valid": 0, "non_functional": 10, "safe_collected": 0, "failure": 0, "safe_omitted": 0}}], "pie": [{"label": "Valid", "count": 127, "percent": 57.7, "color": "#00B000"}, {"label": "Safe but unsuccessful", "count": 44, "percent": 20.0, "color": "#FFC107"}, {"label": "Non-functional", "count": 39, "percent": 17.7, "color": "#D32F2F"}, {"label": "Failure", "count": 10, "percent": 4.5, "color": "#BA68C8"}], "pie_total": 220};

  async function loadData() {
    return EMBEDDED_DATA;
  }

  function renderPieLegend(pie) {
    const host = document.getElementById("pieLegend");
    if (!host) return;
    host.innerHTML = pie
      .map(
        (item) => `
      <button type="button" class="legend-item" data-label="${item.label}">
        <span class="swatch" style="background:${item.color}"></span>
        <span class="legend-text">
          <strong>${item.label}</strong>
          <em>${item.percent}% · ${item.count}</em>
        </span>
      </button>`
      )
      .join("");
  }

  function createPieChart(pie) {
    const canvas = document.getElementById("pieChart");
    if (!canvas || !window.Chart) return null;

    const chart = new Chart(canvas, {
      type: "doughnut",
      data: {
        labels: pie.map((d) => d.label),
        datasets: [
          {
            data: pie.map((d) => d.count),
            backgroundColor: pie.map((d) => d.color),
            borderColor: "#ffffff",
            borderWidth: 2,
            hoverOffset: 10,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "52%",
        plugins: {
          legend: { display: false },
          tooltip: {
            ...tooltipStyle,
            callbacks: {
              label(ctx) {
                const item = pie[ctx.dataIndex];
                return ` ${item.count} routes (${item.percent}%)`;
              },
            },
          },
        },
      },
    });

    const legend = document.getElementById("pieLegend");
    if (legend) {
      legend.addEventListener("click", (event) => {
        const btn = event.target.closest(".legend-item");
        if (!btn) return;
        const label = btn.dataset.label;
        const idx = pie.findIndex((d) => d.label === label);
        if (idx < 0) return;
        chart.toggleDataVisibility(idx);
        btn.classList.toggle("is-off", !chart.getDataVisibility(idx));
        chart.update();
      });
    }

    return chart;
  }

  function createBarChart(scenarios) {
    const canvas = document.getElementById("barChart");
    if (!canvas || !window.Chart) return null;

    const labels = scenarios.map((s) => s.scenario);
    const datasets = seriesMeta.map((meta) => ({
      label: meta.label,
      data: scenarios.map((s) => s[meta.key] || 0),
      backgroundColor: meta.color,
      borderWidth: 0,
      borderSkipped: false,
      categoryPercentage: 0.88,
      barPercentage: 0.95,
      maxBarThickness: 18,
      stack: meta.stack,
    }));

    return new Chart(canvas, {
      type: "bar",
      data: { labels, datasets },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "nearest", axis: "y", intersect: true },
        plugins: {
          legend: {
            position: "top",
            align: "start",
            labels: {
              boxWidth: 14,
              boxHeight: 14,
              padding: 14,
              color: "#15202b",
              font: { size: 13 },
            },
          },
          tooltip: {
            ...tooltipStyle,
            titleFont: { size: 14, weight: "600" },
            bodyFont: { size: 13 },
            callbacks: {
              title(items) {
                return items[0]?.label || "";
              },
              label(ctx) {
                const value = Number(ctx.raw || 0);
                if (value <= 0) return null;
                return ` ${ctx.dataset.label}: ${value.toFixed(2)}%`;
              },
              footer(items) {
                if (!items.length) return "";
                const idx = items[0].dataIndex;
                const row = scenarios[idx];
                const expert =
                  (row.valid || 0) +
                  (row.non_functional || 0) +
                  (row.safe_collected || 0) +
                  (row.failure || 0) +
                  (row.safe_omitted || 0);
                return `Expert total: ${expert.toFixed(2)}% · Bench2Drive: ${row.bench2drive.toFixed(2)}%`;
              },
            },
          },
        },
        scales: {
          x: {
            stacked: true,
            min: 0,
            suggestedMax: 8,
            title: {
              display: true,
              text: "Percentage (%)",
              color: "#3a4a58",
              font: { size: 13, weight: "600" },
            },
            grid: { color: "rgba(215, 222, 230, 0.9)" },
            ticks: { color: "#3a4a58", font: { size: 12 } },
          },
          y: {
            stacked: true,
            grid: { display: false },
            ticks: {
              color: "#15202b",
              font: { size: 12 },
              autoSkip: false,
            },
          },
        },
      },
    });
  }

  async function init() {
    try {
      const data = await loadData();
      renderPieLegend(data.pie);
      createPieChart(data.pie);
      createBarChart(data.scenarios);
    } catch (err) {
      console.error(err);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
