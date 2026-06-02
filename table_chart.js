// table_chart.js
// Chart 2: Arrow table — % change figures showing decade of rising pressure
// then the 2016-2021 fall driven by COVID-era housing intervention
// Renders into: #chart-table

// Shows percentage change figures for all 13 regions across three time periods with colour coding.

// No d3.csv() — the data is hardcoded directly into the file because the table values are fixed and don't need to be calculated.
// Call the function immediately when the script loads
build_table_chart();

function build_table_chart() {

  const trace = {
    type: 'table', //type: 'table' - Plotly's built-in table trace type. Takes arrays for headers and cells.

    // Area column wider to fit full region names, data columns equal
    columnwidth: [230, 130, 130, 130],

    header: {
      values: ['Area', '2006 - 2011', '2011 - 2016', '2016 - 2021'],
      fill: { color: ['#ffffff', '#ffffff', '#ffffff', '#ffffff'] },
      font: { size: 13, family: 'Open Sans, sans-serif', color: '#333333' },
      align: 'left',
      line: { color: '#dddddd', width: 1 },
      height: 36
    },

    cells: { //cells.values - four arrays, one per column. First array is region names, next three are the percentage change figures with arrows.
      values: [
        // All 13 regions (hardcoded)
        [
          'City and Inner South', 'Inner West', 'Parramatta',
          'Inner South West', 'South West', 'Blacktown',
          'Eastern Suburbs', 'Outer South West', 'Outer West and Blue Mtns',
          'Ryde', 'North Sydney and Hornsby', 'Northern Beaches', 'Sutherland'
        ],
        // 2006-2011 - most regions rising 
        [
          '↑ 23.2%', '↑ 88.7%', '↓ 0.1%',
          '↑ 106.8%', '↑ 50.9%', '↑ 71.2%',
          '↑ 19.8%', '↑ 51.6%', '↑ 52.9%',
          '↓ 26.9%', '↓ 1.4%', '↓ 0.7%', '↓ 60.6%'
        ],
        // 2011-2016 - sharp rises everywhere
        [
          '↑ 38.4%', '↑ 34.3%', '↑ 103.4%',
          '↑ 64.6%', '↑ 46.1%', '↑ 9.7%',
          '↑ 18.6%', '↑ 34.7%', '↑ 19.6%',
          '↑ 60.6%', '↑ 20.5%', '↑ 48.3%', '↓ 18.2%'
        ],
        // 2016-2021 - city-wide fall after intervention
        [
          '↓ 21.1%', '↓ 2.4%', '↓ 25.4%',
          '↓ 4.2%', '↓ 18.9%', '↑ 4.3%',
          '↑ 12.9%', '↓ 3.2%', '↓ 13.8%',
          '↑ 0.2%', '↓ 22.5%', '↓ 26.0%', '↓ 6.4%'
        ]
      ],

      fill: { //cells.fill.color - one colour array per column. Orange for rising figures, blue for falling figures. The colour pattern across the three time periods shows the crisis building then falling visually without needing to read every number.
        color: [
          // Area column — white
          ['white','white','white','white','white','white','white','white','white','white','white','white','white'],

          // 2006-2011 — orange for rises, blue for falls
          ['#fde8d8','#fde8d8','#d4e4f7',
           '#fde8d8','#fde8d8','#fde8d8',
           '#fde8d8','#fde8d8','#fde8d8',
           '#d4e4f7','#d4e4f7','#d4e4f7','#d4e4f7'],

          // 2011-2016 — almost all orange (rising crisis)
          ['#fde8d8','#fde8d8','#fde8d8',
           '#fde8d8','#fde8d8','#fde8d8',
           '#fde8d8','#fde8d8','#fde8d8',
           '#fde8d8','#fde8d8','#fde8d8','#d4e4f7'],

          // 2016-2021 — mostly blue (intervention working)
          ['#d4e4f7','#d4e4f7','#d4e4f7',
           '#d4e4f7','#d4e4f7','#fde8d8',
           '#fde8d8','#d4e4f7','#d4e4f7',
           '#fde8d8','#d4e4f7','#d4e4f7','#d4e4f7']
        ]
      },

      font: {
        size: [13, 13, 13, 13],
        family: 'Open Sans, sans-serif',
        color: ['#444444', '#333333', '#333333', '#333333']
      },
      align: 'left',
      line: { color: '#dddddd', width: 1 },
      height: 30
    }
  };

  //Controls UI behaviour
  const layout = {
    margin: { l: 20, r: 20, t: 20, b: 20 },
    font: { family: 'Open Sans, sans-serif' }
  };

  //Draws the plot 
  Plotly.newPlot('chart-table', [trace], layout);
}