// slope_chart_v1.js
// ACT 1 chart — line chart showing homelessness counts for 2006, 2011, 2016 ONLY
// 2021 data deliberately withheld here — introduced for the first time via the map
// Same 6 regions and styling as slope_chart_v2.js for visual consistency
// Draws into div id="chart-slope-v1" in the html

d3.csv('sydney_data.csv').then((data) => {
  const traces = process_slope_data_v1(data);
  build_slope_chart_v1(traces);
});

function process_slope_data_v1(data) {

  // Same 6 regions as the full chart — inner three (orange), outer three (blue)
  const regions = ['City and Inner South', 'Inner West', 'Ryde', 'Parramatta', 'South West', 'Blacktown'];

  // Name lookup — finds each region's row from the CSV, preserving our chosen order
  const filtered = regions.map(name => data.find(row => row.area === name));

  // Three years only — 2021 excluded intentionally to withhold the reveal
  const years = [2006, 2011, 2016];

  // Same colours as slope_chart_v2.js — consistency across both charts
  const colors = {
    inner: '#e07b39',
    outer: '#4a7fb5'
  };

  const region_configs = [
    { name: 'City and Inner South', color: colors.inner, dash: 'solid', width: 2.5 },
    { name: 'Inner West',           color: colors.inner, dash: 'solid', width: 2.5 },
    { name: 'Ryde',                 color: colors.inner, dash: 'solid', width: 2.5 },
    { name: 'Parramatta',           color: colors.outer, dash: 'solid', width: 2.5 },
    { name: 'South West',           color: colors.outer, dash: 'solid', width: 2.5 },
    { name: 'Blacktown',            color: colors.outer, dash: 'solid', width: 2.5 }
  ];

  // Build one trace per region — each trace is one line on the chart
  const traces = region_configs.map(config => {
    const row = filtered.find(r => r.area === config.name);

    // Three data points only — Number() converts d3 strings to actual numbers
    const values = [
      Number(row.homeless_2006),
      Number(row.homeless_2011),
      Number(row.homeless_2016)
    ];

    return {
      type: 'scatter',
      mode: 'lines+markers',
      name: config.name,
      x: years,
      y: values,
      line: { color: config.color, width: config.width, dash: config.dash },
      marker: { color: config.color, size: 7, symbol: 'circle' },
      // %{y:,} formats count with comma separators, <extra></extra> removes default trace label
      hovertemplate:
        '<b>' + config.name + '</b><br>' +
        'Year: %{x}<br>' +
        'Homeless count: %{y:,}<br>' +
        '<extra></extra>'
    };
  });

  return traces;
}

function build_slope_chart_v1(traces) {

  const layout = {
    height: 480,
    // Right margin 160 makes room for region name labels outside the plot area
    margin: { l: 70, r: 160, t: 40, b: 60 },
    autosize: true,
    font: { family: 'Open Sans, sans-serif', size: 13, color: '#444444' },
    paper_bgcolor: '#ffffff',
    plot_bgcolor: '#ffffff',
    showlegend: false,

    xaxis: {
      // Only three census years — no 2021
      tickvals: [2006, 2011, 2016],
      ticktext: ['2006', '2011', '2016'],
      showgrid: false,
      zeroline: false,
      tickfont: { size: 13, family: 'Open Sans, sans-serif' }
    },

    yaxis: {
      title: { text: 'People experiencing homelessness', standoff: 15 },
      showgrid: true,
      gridcolor: '#f0f0f0',
      zeroline: false,
      tickformat: ',' // Comma formatting so 6196 displays as 6,196
    },

    shapes: [
      // Dashed line at 2016 — marks the peak, hints something follows
      {
        type: 'line',
        x0: 2016, x1: 2016,
        y0: 0, y1: 1,
        xref: 'x', yref: 'paper',
        line: { color: '#cccccc', width: 1, dash: 'dash' }
      }
    ],

    annotations: [
      // Annotation pointing at the 2016 peak — crisis is at its highest
      {
        x: 2013,
        y: 5500,
        xref: 'x',
        yref: 'y',
        text: 'Crisis peaking<br>city-wide by 2016',
        showarrow: true,
        arrowhead: 2,
        arrowcolor: '#666666',
        ax: -20,
        ay: -40,
        font: { family: 'Open Sans, sans-serif', size: 12, color: '#555555' },
        bgcolor: 'rgba(255,255,255,0.8)',
        bordercolor: '#dddddd',
        borderwidth: 1
      },

      // Region labels positioned at 2016 values — the rightmost data point
      // City and Inner South 2016 = 6196
      { x: 2016.2, xref: 'x', yref: 'y', xanchor: 'left',
        showarrow: false, y: 6196, text: 'City & Inner South',
        font: { color: '#e07b39', size: 11, family: 'Open Sans, sans-serif' } },
      // Inner West 2016 = 2572
      { x: 2016.2, xref: 'x', yref: 'y', xanchor: 'left',
        showarrow: false, y: 2572, text: 'Inner West',
        font: { color: '#e07b39', size: 11, family: 'Open Sans, sans-serif' } },
      // Ryde 2016 = 485
      { x: 2016.2, xref: 'x', yref: 'y', xanchor: 'left',
        showarrow: false, y: 485, text: 'Ryde',
        font: { color: '#e07b39', size: 11, family: 'Open Sans, sans-serif' } },
      // Parramatta 2016 = 4347
      { x: 2016.2, xref: 'x', yref: 'y', xanchor: 'left',
        showarrow: false, y: 4347, text: 'Parramatta',
        font: { color: '#4a7fb5', size: 11, family: 'Open Sans, sans-serif' } },
      // South West 2016 = 3071, nudged down slightly to avoid overlap with Inner West
      { x: 2016.2, xref: 'x', yref: 'y', xanchor: 'left',
        showarrow: false, y: 2900, text: 'South West',
        font: { color: '#4a7fb5', size: 11, family: 'Open Sans, sans-serif' } },
      // Blacktown 2016 = 1554
      { x: 2016.2, xref: 'x', yref: 'y', xanchor: 'left',
        showarrow: false, y: 1554, text: 'Blacktown',
        font: { color: '#4a7fb5', size: 11, family: 'Open Sans, sans-serif' } }
    ]
  };

  const config = {
    scrollZoom: false,
    displayModeBar: false,
    showLink: false,
    plotlyServerURL: ''
  };

  // Draws the chart into chart-slope-v1 div
  Plotly.newPlot('chart-slope-v1', traces, layout, config);
}
