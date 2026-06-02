// affordability_heatmap.js
// Heatmap showing affordability advantage by distance from CBD
// Metric: how much cheaper each distance band is compared to 0–10km in the same year
// Formula: ((innerRent - bandRent) / innerRent) * 100
// Renders into: #chart-heatmap

function build_heatmap() {
  const x_bands = ['0–10km', '10–20km', '20–30km', '30–40km', '40km+'];

  // Replace these with your real median rent values if needed.
  // Rows are ordered: 2011, 2016, 2021
  const rent_values = [
    [100.0, 90.0, 80.0, 62.4, 62.4],   // 2011
    [104.0, 105.5, 85.0, 82.0, 72.5],   // 2016
    [110.0, 109.3, 95.0, 90.0, 81.0],   // 2021
  ];

  const years = ['2011', '2016', '2021'];

  // Convert rent values into affordability advantage.
  // 0–10km is always 0 because it is the comparison baseline for that year.
  const advantage_values = rent_values.map(row => {
    const innerRent = row[0];

    return row.map(value => {
      return ((innerRent - value) / innerRent) * 100;
    });
  });

  const trace = {
    type: 'heatmap',
    x: x_bands,
    y: [0, 1, 2],
    z: advantage_values,

    // Light = stronger affordability advantage
    // Dark = little/no affordability advantage
    colorscale: [
      [0, '#3d2510'],
      [0.25, '#6b4c28'],
      [0.5, '#a07850'],
      [0.75, '#d4b896'],
      [1, '#f5f0e8']
    ],

    zmin: 0,
    zmax: 45,

    text: advantage_values.map(row =>
      row.map(v => `${Math.round(v)}%`)
    ),
    texttemplate: '%{text}',
    textfont: {
      family: 'Open Sans, sans-serif',
      size: 13,
      color: '#ffffff'
    },

    hovertemplate:
      '<b>%{x}</b><br>' +
      '%{text} cheaper than 0–10km<br>' +
      '<extra></extra>',

    colorbar: {
      title: { text: '% cheaper' },
      thickness: 12,
      len: 0.55,
      tickvals: [0, 10, 20, 30, 40],
      ticktext: ['0', '10', '20', '30', '40']
    }
  };

  const layout = {
    height: 300,
    margin: { l: 60, r: 260, t: 40, b: 85 },
    font: { family: 'Open Sans, sans-serif', size: 13, color: '#444444' },
    paper_bgcolor: '#ffffff',
    plot_bgcolor: '#ffffff',

    xaxis: {
      title: { text: 'Distance from Sydney CBD', standoff: 12 },
      tickfont: { size: 12 },
      side: 'bottom',
      showgrid: false,
      zeroline: false,
      showline: false
    },

    yaxis: {
      tickfont: { size: 13 },
      tickvals: [0, 1, 2],
      ticktext: years,
      showgrid: false,
      zeroline: false,
      showline: false
    },

    // annotations: [
    //   {
    //     x: '40km+',
    //     y: 0,
    //     xref: 'x',
    //     yref: 'y',
    //     text: 'Moving further out<br>offered a clear affordability advantage',
    //     xshift: 115,
    //     yshift: -28,
    //     font: { size: 11, color: '#555555', family: 'Open Sans, sans-serif' },
    //     bgcolor: 'rgba(255,255,255,0.9)',
    //     bordercolor: '#dddddd',
    //     borderwidth: 1,
    //     xanchor: 'left',
    //     yanchor: 'middle'
    //   },
    //   {
    //     x: '40km+',
    //     y: 2,
    //     xref: 'x',
    //     yref: 'y',
    //     text: 'The affordability advantage<br>has narrowed',
    //     showarrow: false,
    //     xshift: 115,
    //     yshift: 28,
    //     font: { size: 11, color: '#555555', family: 'Open Sans, sans-serif' },
    //     bgcolor: 'rgba(255,255,255,0.9)',
    //     bordercolor: '#dddddd',
    //     borderwidth: 1,
    //     xanchor: 'left',
    //     yanchor: 'middle'
    //   }
    // ]
  };

  const config = {
    scrollZoom: false,
    displayModeBar: false,
    responsive: true
  };

  Plotly.newPlot('chart-heatmap', [trace], layout, config);
}

build_heatmap();