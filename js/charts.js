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

  async function loadData() {
    const res = await fetch("assets/data/scenario_distribution.json");
    if (!res.ok) throw new Error("Failed to load scenario data");
    return res.json();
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
