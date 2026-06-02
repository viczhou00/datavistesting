// map_chart.js
// Chart 4: Choropleth map - homelessness % change by Sydney SA4 region
// Slider toggles between 2011-2016 and 2016-2021 to show the city-wide reversal
// Draws into the div id="chart-map" in the html

// Choropleth map of Sydney coloured by homelessness percentage change. Slider switches between 2011-2016 and 2016-2021.

//Promise.all([d3.csv(), d3.json()]) — loads two files simultaneously. The CSV for the data, the GeoJSON for the map shapes. Both must finish loading before the chart can draw.
//Promise.all loads both files at the same time, waiting for all of them to finish before running the next step
Promise.all([
  d3.csv('sydney_data.csv'), // Homelessness data
  //GeoJSON file made with mapshaper 
  d3.json('sydney_sa4.geojson') //GeoJSON file containing the geographic boundaries of each SA4 region 
]).then(([data, geojson]) => { //Results come back as an array and is named directly - data for CSV result. geojson for GeoJSON result
  build_map_chart(data, geojson);
});

function build_map_chart(data, geojson) {
  // Extract region names and both sets of % change figures upfront
  const areas = data.map(row => row.area);
  // Both time periods needed immediately so the slider can swap between them
  // Number() converts strings to numbers 
  const change_11_16 = data.map(row => Number(row.change_11_16));
  const change_16_21 = data.map(row => Number(row.change_16_21));

  // Choroplethmapbox is the deprecated Mapbox trace — reason for using Plotly 2.27.0
  const trace = {
    type: 'choroplethmapbox',
    geojson: geojson, // Geojson provides the shape of each region
    locations: areas, // Locations matches the CSV region names to the GeoJSON shapes
    featureidkey: 'properties.SA4_NAME21', // featureidkey is the field in the GeoJSON that must match the region names exactly

    // z is the value that determines the colour - starts on 2011-2016
    z: change_11_16,

    // Diverging colour scale — blue for falls, white for no change, red for rises
    colorscale: [
      [0,   '#4a7fb5'],
      [0.4, '#aec8e0'],
      [0.5, '#f5f5f5'],
      [0.6, '#f0b48a'],
      [1,   '#c0392b']
    ],

    // Fixed range so both periods use the same colour scale
    // Makes the visual flip meaningful when switching periods
    zmin: -60, //zmin: -60, zmax: 90, zmid: 0 — fixed range so both time periods use identical colour scales. Essential for the slider comparison to be honest. White always means zero change.
    zmax: 90,
    zmid: 0,

    // Custom hover showing region name and exact % change
    hovertemplate:
      '<b>%{location}</b><br>' +
      'Homelessness change: %{z:.1f}%' +
      '<extra></extra>',

    colorbar: {
      title: { text: '% change' },
      thickness: 15,
      len: 0.5,
      ticksuffix: '%'
    },

    marker: { opacity: 0.85 }
  };

  const map_layout = {
    height: 580,
    margin: { l: 0, r: 0, t: 30, b: 80 },
    font: { family: 'Open Sans, sans-serif', size: 13, color: '#444444' },

  // Carto-positron is a free basemap that needs no API key
  // Light grey so it doesn't compete with the data colours
  // Center and zoom were manually tuned to fit all 13 Sydney regions in frame
  // mapbox: { style: 'carto-positron' } — clean light basemap that needs no API key.
    mapbox: {
      style: 'carto-positron',
      center: { lon: 151.05, lat: -33.85 },  // shifted east and south
      zoom: 8.5                               // pulled back slightly
    },

    // sliders — the drag control. Each step calls restyle to swap the z array. The colour flip across the whole map when dragging is the visual argument.
    // Slider toggles between the two census periods
    // Colour pattern flipping is the visual argument — reversal happened city-wide
    // Slider swaps the z values between the two time periods - slider was made with the help of Claude
    sliders: [{
      steps: [
        {
          // Period 1: 2011-2016 - outer suburbs absorbing, inner areas declining
          method: 'restyle', // Restyle changes trace data, relayout would change layout properties
          label: '2011 → 2016',
          args: [{ z: [change_11_16] }]
        },
        {
          // Period 2: 2016-2021 — the reversal, colours flip across the whole city
          method: 'restyle',
          label: '2016 → 2021',
          args: [{ z: [change_16_21] }]
        }
      ],
      active: 0, // Active: 0 means the map starts on 2011-2016 when the page loads
      x: 0.5,
      xanchor: 'center',
      y: 0,
      yanchor: 'top',
      len: 0.5,
      pad: { t: 20, b: 10 },
      currentvalue: {
        prefix: 'Period: ',
        visible: true,
        xanchor: 'center',
        font: { size: 13, color: '#444444', family: 'Open Sans, sans-serif' },
        offset: 20
      },
      transition: { duration: 500, easing: 'cubic-in-out' }
    }],

    // Annotation is a small colour key in the top left corner
    annotations: [{
      x: 0.01,
      y: 0.97,
      xref: 'paper',
      yref: 'paper',
      text: 'Blue = homelessness fell   Red = homelessness rose',
      showarrow: false,
      bgcolor: 'rgba(255,255,255,0.85)',
      bordercolor: '#dddddd',
      borderwidth: 1,
      font: { size: 11, color: '#666666' }
    }]
  };

  //Controls UI behaviour
  const config = {
    scrollZoom: false,
    displayModeBar: false
  };

  //Draws the plot 
  Plotly.newPlot('chart-map', [trace], map_layout, config);
}

//Plotly version pinned to 2.27.0 — because choroplethmapbox was deprecated in 2.35 when Plotly switched from Mapbox to MapLibre.