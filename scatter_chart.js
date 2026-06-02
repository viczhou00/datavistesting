// scatter_chart.js
// Chart 3: Scatter plot - rent change vs homelessness change 2016-2021
// Shows that rents kept rising even as homelessness appeared to fall after intervention
// Every dot sits in the right half (positive rent change) - the underlying pressure never eased
// Renders into: #chart-scatter
// Toggle button switches between outer suburbs only (default) and all regions

// Plots rent change vs homelessness change 2016-2021 for Sydney regions. Shows rents kept rising even as homelessness appeared to fall.

// D3 Reads the CSV, .then waits for it to finish before passing the data straight into the chart builder
// Simpler than slope chart so no separate processing function needed
d3.csv('sydney_data.csv').then((data) => {
  build_scatter_chart(data);
});

function build_scatter_chart(data) {

  // The six regions considered outer Sydney - used for the default filtered view
  // Toggle button switches between this and all 13 regions
  const outer_regions = [
    'Parramatta', 'South West', 'Blacktown',
    'Outer South West', 'Inner South West', 'Outer West and Blue Mountains'
  ];

  //calc_rent_change — calculates rent percentage change on the fly from the raw rent_2016 and rent_2021 values. Not stored in the CSV - calculated in code to keep the source data clean.
  // Rent % change calculated here rather than stored in CSV
  // Keeps the source data clean - only raw values stored, calculation done in code
  // Math.round() only rounds to whole numbers
  // Multiplying by 10 before and dividing after is the trick for 1 decimal place
  // 25.47 becomes 254.7 → rounds to 255 → divide by 10 = 25.5
  const calc_rent_change = (row) => {
    const r2016 = Number(row.rent_2016);
    const r2021 = Number(row.rent_2021);
    return Math.round(((r2021 - r2016) / r2016) * 100 * 10) / 10;
  };

  // Two datasets built upfront — outer_data and all_data. Both fully processed before the chart renders so the toggle can switch instantly.
  // Two complete datasets built upfront so the toggle can switch instantly
  // Filter() keeps only rows where the area is in our outer_regions list
  // Each dataset needs x (rent change), y (homelessness change), and names for labels
  const outer_data = data.filter(row => outer_regions.includes(row.area));
  const all_data = data;

  const outer_x = outer_data.map(calc_rent_change);
  const outer_y = outer_data.map(row => Number(row.change_16_21));
  const outer_names = outer_data.map(row => row.area);

  const all_x = all_data.map(calc_rent_change);
  const all_y = all_data.map(row => Number(row.change_16_21));
  const all_names = all_data.map(row => row.area);

  // Label positions tuned manually for each region to prevent overlaps
  // Switch checks the region name and returns where to put the label
  // Default catches any region not listed
  const all_textpositions = all_data.map(row => {
    switch (row.area) {
      case 'Inner West': return 'top center';
      case 'Ryde': return 'top center';
      case 'City and Inner South': return 'top center';
      case 'Blacktown': return 'bottom center';
      case 'Eastern Suburbs': return 'bottom center';
      case 'Parramatta': return 'bottom center';
      case 'South West': return 'bottom center';
      case 'Outer South West': return 'top right';
      case 'Inner South West': return 'bottom center';
      case 'Outer West and Blue Mountains': return 'bottom center';
      case 'Northern Beaches': return 'top center';
      case 'North Sydney and Hornsby': return 'top center';
      case 'Sutherland': return 'bottom right';
      default: return 'top center';
    }
  });

  const outer_textpositions = outer_data.map(row => {
    switch (row.area) {
      case 'Blacktown': return 'top right';
      case 'South West': return 'bottom center';
      case 'Parramatta': return 'bottom center';
      case 'Outer South West': return 'top center';
      case 'Inner South West': return 'bottom center';
      case 'Outer West and Blue Mountains': return 'bottom center';
      default: return 'top center';
    }
  });

  // The dotted horizontal line at zero which is drawn as its own trace with two points
  // Divides the chart into fell (below) and rose (above)
  // Hoverinfo none stops a tooltip appearing when you mouse over it
  const zero_line = {
    type: 'scatter',
    mode: 'lines',
    x: [-5, 30],
    y: [0, 0],
    line: { color: '#cccccc', width: 1, dash: 'dot' },
    hoverinfo: 'none',
    showlegend: false
  };

  // Markers+text = dots with labels, no connecting lines
  // Text array labels each dot with its region name
  // Opacity 0.8 so overlapping dots are still visible through each other
  // %{text} in hover inserts the region name, .1f formats to 1 decimal place
  const scatter_trace = {
    type: 'scatter',
    mode: 'markers+text',
    x: outer_x,
    y: outer_y,
    text: outer_names,
    textposition: outer_textpositions,
    marker: { size: 10, color: '#4a7fb5', opacity: 0.8 },
    hovertemplate:
      '<b>%{text}</b><br>' +
      'Rent change: %{x:.1f}%<br>' +
      'Homelessness change: %{y:.1f}%' +
      '<extra></extra>',
    showlegend: false
  };

  const scatter_layout = {
    height: 520,
    margin: { l: 80, r: 40, t: 60, b: 80 },
    font: { family: 'Open Sans, sans-serif', size: 13, color: '#444444' },
    showlegend: false,
    xaxis: {
      title: { text: 'Rent change 2016-2021 (%)' },
      zeroline: false,
      gridcolor: '#f0f0f0'
    },
    yaxis: {
      title: { text: 'Homelessness change 2016-2021 (%)' },
      zeroline: false,
      zerolinecolor: '#cccccc',
      zerolinewidth: 1,
      gridcolor: '#f0f0f0'
    },
    annotations: [],

    // updatemenus — the toggle buttons. Each button swaps data for both traces simultaneously. The args array always provides values for both traces in order — zero line first, scatter dots second. Order matters.
    // Updatemenus creates the two toggle buttons
    // Args must provide new values for both traces in order — zero line first, scatter second
    // Zero line values stay the same, only the scatter data changes
    // Showactive highlights the currently selected button
    updatemenus: [{
      buttons: [
        {
          method: 'update',
          label: 'Outer suburbs',
          args: [{
            x: [[-5, 30], outer_x],
            y: [[0, 0], outer_y],
            text: [[], outer_names],
            textposition: [[], outer_textpositions]
          }]
        },
        {
          method: 'update',
          label: 'All regions',
          args: [{
            x: [[-5, 30], all_x],
            y: [[0, 0], all_y],
            text: [[], all_names],
            textposition: [[], all_textpositions]
          }]
        }
      ],
      direction: 'left',
      type: 'buttons',
      showactive: true,
      x: 0, xanchor: 'left',
      y: 1.1, yanchor: 'top'
    }]
  };

  //Controls UI behaviour 
  const config = {
    scrollZoom: false,
    displayModeBar: false
  };

  //Plotly.newPlot('chart-scatter', [zero_line, scatter_trace], ...) — zero line must be first because the toggle references traces by position.
  //Draws the plot 
  Plotly.newPlot('chart-scatter', [zero_line, scatter_trace], scatter_layout, config);
}