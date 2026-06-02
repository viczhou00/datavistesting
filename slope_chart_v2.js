// slope_chart_v2.js
// Chart 1: Line chart in place of slope chart - showing homelessness counts across 2006, 2011, 2016, 2021
// Shows decade of city-wide pressure peaking in 2016, then falling after intervention
// It draws inside the div with the id "chart-slope" in the html

// Line chart showing homelessness counts across 2006, 2011, 2016, 2021 for 6 Sydney regions

// Goes through every row in the CSV and pulls out one column
// Returns it as a simple list, which is what Plotly needs to draw a chart
const unpack = (data, key) => data.map(row => row[key]);

// Reads the CSV file — .then() waits for it to finish before doing anything
// Process_slope_data sorts the data, build_slope_chart draws the chart
d3.csv('sydney_data.csv').then((data) => {
  const traces = process_slope_data(data);
  build_slope_chart(traces);
});

function process_slope_data(data) {
  //const regions - hardcoded list of the 6 regions you want to plot out of 13.
  // Only plotting 6 of 13 regions which were chosen to show the spread across inner and outer Sydney
  const regions = ['City and Inner South', 'Inner West', 'Ryde', 'Parramatta', 'South West', 'Blacktown'];

  //filtered - looks up those 6 rows from the CSV by name using .find(). 
  // First 3 will be orange (inner), last 3 blue (outer)
  const filtered = regions.map(name => data.find(row => row.area === name));

  // Years is the shared x-axis so there are same four points for every line
  const years = [2006, 2011, 2016, 2021];

  // Colour palette — inner regions orange, outer regions blue
  // Consistent with the table and map colour coding
  // Colours stored by name so I only change them once if I redesign
  const colors = {
    inner: '#e07b39',
    outer: '#4a7fb5'
  };

  // One config object per region: name, colour, line style, thickness
  // All solid because colour alone is enough to tell inner from outer
  // Width 2.5 is slightly above Plotly's default 2, which is cleaner on screen
  const region_configs = [
    {
      name: 'City and Inner South',
      color: colors.inner,
      dash: 'solid',
      width: 2.5
    },
    {
      name: 'Inner West',
      color: colors.inner,
      dash: 'solid',
      width: 2.5
    },
    {
      name: 'Ryde',
      color: colors.inner,
      dash: 'solid',
      width: 2.5
    },
    { name: 'Parramatta',
     color: colors.outer, 
     dash: 'solid', 
     width: 2.5 
    },
    { name: 'South West', 
    color: colors.outer, 
    dash: 'solid', 
    width: 2.5 
  },
    { name: 'Blacktown', 
    color: colors.outer, 
    dash: 'solid', 
    width: 2.5 
  }
  ];

//region_configs - stores the name, colour, and line style for each region in one place.
//The .map() loop — goes through all 6 configs and builds one trace per region. A trace is one line on the chart.
// Loops over all 6 region configs and builds one Plotly trace per region
  const traces = region_configs.map(config => {
    
    // Finds the matching CSV row for this region by name
    // Gives access to all the columns for that region
    const row = filtered.find(r => r.area === config.name);

    // Number() - d3.csv loads everything as strings, Number() converts the string to an actual number
    const values = [
      Number(row.homeless_2006),
      Number(row.homeless_2011),
      Number(row.homeless_2016),
      Number(row.homeless_2021)
    ];

    // 'scatter' is Plotly's type for all line and scatter plots
    // mode determines whether it draws lines, dots, or both
    // https://plotly.com/javascript/line-and-scatter/
    return {
      type: 'scatter',
      mode: 'lines+markers', // lines+markers = connecting line AND a dot at each data point
      name: config.name,
      x: years, // x is the four census years, y is the four homeless counts for this region - Paired as coordinates to draw the line
      y: values,

      // Line styling pulled from region_configs
      line: {
        color: config.color,
        width: config.width,
        dash: config.dash
      },

      // Marker at each census year data point - one size bigger than plotly's default to make it more visible
      marker: {
        color: config.color,
        size: 7,
        symbol: 'circle'
      },

      // Custom hover template — shows region name, year, and count
      // %{y:,} formats the count with comma separators
      // <extra></extra> removes the default trace label Plotly adds to hover boxes
      hovertemplate:
        '<b>' + config.name + '</b><br>' +
        'Year: %{x}<br>' +
        'Homeless count: %{y:,}<br>' +
        '<extra></extra>'
    };
  });

  return traces;
}

function build_slope_chart(traces) {

  // Height fixed, width stretches to fill the container div automatically
  const slope_chart_layout = {
    height: 480,
    margin: { l: 70, r: 160, t: 40, b: 60 }, // Right margin is 160 to make room for the region name labels
    autosize: true,
    font: { family: 'Open Sans, sans-serif', size: 13, color: '#444444' },

    // Clean white background to blend into the paper texture
    paper_bgcolor: '#ffffff',
    plot_bgcolor: '#ffffff',

    // No legend - lines are labelled directly with annotations
    showlegend: false,

    
    xaxis: {
      tickvals: [2006, 2011, 2016, 2021], // Tickvals forces ticks at only the four census years 
      ticktext: ['2006', '2011', '2016', '2021'],
      showgrid: false, //No grid lines
      zeroline: false, //No need for zero line
      tickfont: { size: 13, family: 'Open Sans, sans-serif' }
    },

    // Y axis — homeless count with comma formatting
    yaxis: {
      title: { text: 'People experiencing homelessness', standoff: 15 },
      showgrid: true,
      gridcolor: '#f0f0f0',
      zeroline: false,
      tickformat: ',' //Comma formatting on y-axis so numbers in the thousands display as 4,887
    },

    //shapes - draws the grey rectangle highlighting 2016-2021 and the dashed vertical line at 2016.
    shapes: [
      // Subtle highlight on 2016-2021 period - draws eye to the fall after intervention
      {
        type: 'rect',
        x0: 2016, x1: 2021,
        y0: 0, y1: 1,
        xref: 'x', yref: 'paper',
        fillcolor: 'rgba(240, 240, 240, 0.4)',
        line: { width: 0 },
        layer: 'below'
      },
      // Vertical dashed line at 2016 marks the peak before intervention
      {
        type: 'line',
        x0: 2016, x1: 2016,
        y0: 0, y1: 1,
        xref: 'x', yref: 'paper',
        line: {
          color: '#cccccc',
          width: 1,
          dash: 'dash'
        }
      }
    ],

    //annotations - the text label pointing at the drop, plus the region name labels at the right edge of each line instead of a legend.
    annotations: [
      // Annotation pointing to the 2016-2021 fall after intervention
      {
        x: 2018.5,
        y: 3800,
        xref: 'x',
        yref: 'y',
        text: 'A decade of rising pressure.<br>Then it stopped.',
        showarrow: true,
        arrowhead: 2,
        arrowcolor: '#666666',
        ax: 30,
        ay: -40,
        font: { family: 'Open Sans, sans-serif', size: 12, color: '#555555' },
        bgcolor: 'rgba(255,255,255,0.8)',
        bordercolor: '#dddddd',
        borderwidth: 1
      },

      // Region labels at the right edge - positioned at each line's 2021 value
      // Values updated to match corrected CSV data
      // Inner regions - orange
      {
        // City and Inner South 2021 = 4887 (ABS random adjustment)
        x: 2021.3, xref: 'x', yref: 'y', xanchor: 'left',
        showarrow: false, y: 4887, text: 'City & Inner South',
        font: { color: '#e07b39', size: 11, family: 'Open Sans, sans-serif' }
      },
      {
        // Inner West 2021 = 2509, nudged down to avoid overlap with South West
        x: 2021.3, xref: 'x', yref: 'y', xanchor: 'left',
        showarrow: false, y: 2350, text: 'Inner West',
        font: { color: '#e07b39', size: 11, family: 'Open Sans, sans-serif' }
      },
      {
        // Ryde 2021 = 486
        x: 2021.3, xref: 'x', yref: 'y', xanchor: 'left',
        showarrow: false, y: 486, text: 'Ryde',
        font: { color: '#e07b39', size: 11, family: 'Open Sans, sans-serif' }
      },

      // Outer regions - blue
      {
        // Parramatta 2021 = 3243
        x: 2021.3, xref: 'x', yref: 'y', xanchor: 'left',
        showarrow: false, y: 3243, text: 'Parramatta',
        font: { color: '#4a7fb5', size: 11, family: 'Open Sans, sans-serif' }
      },
      {
        // South West 2021 = 2491, nudged up to avoid overlap with Inner West
        x: 2021.3, xref: 'x', yref: 'y', xanchor: 'left',
        showarrow: false, y: 2700, text: 'South West',
        font: { color: '#4a7fb5', size: 11, family: 'Open Sans, sans-serif' }
      },
      {
        // Blacktown 2021 = 1606
        x: 2021.3, xref: 'x', yref: 'y', xanchor: 'left',
        showarrow: false, y: 1606, text: 'Blacktown',
        font: { color: '#4a7fb5', size: 11, family: 'Open Sans, sans-serif' }
      }
    ]
  };

  //Controls UI behaviour 
  const config = {
    scrollZoom: false,
    displayModeBar: false,
    showLink: false,
    plotlyServerURL: ''
  };

  //Plotly.newPlot('chart-slope', traces, layout, config) — the line that actually draws everything into the div.
  //Draws the plot 
  Plotly.newPlot('chart-slope', traces, slope_chart_layout, config);
}