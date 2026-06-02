// slope_chart.js
// Chart 1: Slope chart — homelessness counts across 2006, 2011, 2016, 2021
// Shows the reversal: inner Sydney surged, outer Sydney stopped absorbing
// Renders into: #chart-slope

// Helper function: extracts one column from the CSV data as an array
// const unpack = (data, key) => data.map(row => row[key]);

// Load the CSV file, then process and render the chart
d3.csv('sydney_data.csv').then((data) => {
  const traces = process_slope_data(data);
  build_slope_chart(traces);
});

function process_slope_data(data) {

  // The 6 key regions in order: inner three (orange) then outer three (blue)
  const regions = ['City and Inner South', 'Inner West', 'Ryde',
    'Parramatta', 'South West', 'Blacktown'];

  // Finds each region's row from the CSV, preserving our chosen order
  const filtered = regions.map(name => data.find(row => row.area === name));

  // Extract homeless counts for each census year as arrays of numbers
  // Number() converts D3's string values to integers
  const values_2006 = filtered.map(row => Number(row.homeless_2006));
  const values_2011 = filtered.map(row => Number(row.homeless_2011));
  const values_2016 = filtered.map(row => Number(row.homeless_2016));
  const values_2021 = filtered.map(row => Number(row.homeless_2021));

  const trace = {
    type: 'parcoords',

    // line controls the colour per region - inner=0 (orange), outer=1 (blue)
    line: {
      color: [0, 0, 0, 1, 1, 1],
      colorscale: [
        [0, '#e07b39'],  // orange for inner Sydney regions
        [1, '#4a7fb5']   // blue for outer Sydney regions
      ],
      showscale: false
    },

    // One dimension per census year — same range keeps slopes comparable
    dimensions: [
      {
        label: '2006',
        values: values_2006,
        range: [500, 5500],
        tickvals: [1000, 2000, 3000, 4000, 5000]
      },
      {
        label: '2011',
        values: values_2011,
        range: [500, 5500],
        tickvals: [1000, 2000, 3000, 4000, 5000]
      },
      {
        label: '2016',
        values: values_2016,
        range: [500, 5500],
        tickvals: [1000, 2000, 3000, 4000, 5000]
      },
      {
        label: '2021',
        values: values_2021,
        range: [500, 5500],
        tickvals: [1000, 2000, 3000, 4000, 5000]
      }
    ],

    // Store 2021 values for label positioning in build function
    _values_2021: values_2021
  };

  return [trace];
}

function build_slope_chart(traces) {

  const values_2021 = traces[0]._values_2021;
  const range_min = 500;
  const range_max = 5500;

  // Convert a count value to a 0-1 paper coordinate
  const to_paper = val => (val - range_min) / (range_max - range_min);

  // Region label definitions
  // y positions manually adjusted where labels would overlap or fall off chart
  // Inner West (0.402) and South West (0.398) are too close - offset them apart
  // Ryde (-0.003) falls below chart — clamp to 0.03
  const label_annotations = [
    { text: 'City and Inner South', y: to_paper(4898), color: '#e07b39' },
    { text: 'Inner West', y: to_paper(2509) + 0.04, color: '#e07b39' },  // nudged up
    { text: 'Ryde', y: 0.06, color: '#e07b39' },
    { text: 'Parramatta', y: to_paper(3246), color: '#4a7fb5' },
    { text: 'South West', y: to_paper(2491) - 0.04, color: '#4a7fb5' },  // nudged down
    { text: 'Blacktown', y: to_paper(1621), color: '#4a7fb5' }
  ].map(label => ({
    x: 1.01,
    xref: 'paper',
    yref: 'paper',
    xanchor: 'left',
    showarrow: false,
    y: label.y,
    text: label.text,
    font: {
      color: label.color,
      size: 11,
      family: 'Open Sans, sans-serif'
    }
  }));

  const slope_chart_layout = {
    height: 480,
    margin: { l: 60, r: 180, t: 30, b: 20 },
    font: {
      family: 'Open Sans, sans-serif',
      size: 13,
      color: '#444444'
    },

    annotations: [
      // Crossover annotation pointing to the 2016→2021 reversal
      {
        x: 0.85,
        y: 0.55,
        xref: 'paper',
        yref: 'paper',
        text: '2016–2021: Inner Sydney surges,<br>Outer Sydney stalls',
        showarrow: true,
        arrowhead: 2,
        arrowcolor: '#333333',
        ax: 40,
        ay: -40,
        font: {
          family: 'Open Sans, sans-serif',
          size: 12,
          color: '#444444'
        }
      },
      // Region labels on the right edge at each line's 2021 position
      ...label_annotations
    ]
  };

  const config = {
    scrollZoom: false,
    editable: false,
    displayModeBar: false
  };

  // Render chart then thicken lines after Plotly finishes drawing
  // parcoords ignores line.width so we modify the SVG paths directly
  Plotly.newPlot('chart-slope', traces, slope_chart_layout, config).then(() => {
    setTimeout(() => {
      const lines = document.querySelectorAll('#chart-slope path:not(.domain)');
      lines.forEach(line => {
        line.style.strokeWidth = '3px';
        line.style.opacity = '0.85';
      });
    }, 300);
  });
}