// table_chart_v1.js
// ACT 1 table — % change for 2006-2011 and 2011-2016 ONLY
// 2016-2021 column deliberately excluded — that data introduced via the map
// Shows the decade of rising pressure before the reveal
// Draws into div id="chart-table-v1" in the html

// Data is hardcoded directly — no d3.csv() needed because values are fixed
build_table_chart_v1();

function build_table_chart_v1() {

  const trace = {
    type: 'table',

    // Two data columns only — 2016-2021 withheld until after the map reveal
    columnwidth: [230, 150, 150],

    header: {
      values: ['Area', '2006 - 2011', '2011 - 2016'],
      fill: { color: ['#ffffff', '#ffffff', '#ffffff'] },
      font: { size: 13, family: 'Open Sans, sans-serif', color: '#333333' },
      align: 'left',
      line: { color: '#dddddd', width: 1 },
      height: 36
    },

    cells: {
      values: [
        // All 13 regions
        [
          'City and Inner South', 'Inner West', 'Parramatta',
          'Inner South West', 'South West', 'Blacktown',
          'Eastern Suburbs', 'Outer South West', 'Outer West and Blue Mtns',
          'Ryde', 'North Sydney and Hornsby', 'Northern Beaches', 'Sutherland'
        ],
        // 2006-2011 — mixed picture, crisis beginning to build
        [
          '↑ 23.2%', '↑ 88.7%', '↓ 0.1%',
          '↑ 106.8%', '↑ 50.9%', '↑ 71.2%',
          '↑ 19.8%', '↑ 51.6%', '↑ 52.9%',
          '↓ 26.9%', '↓ 1.4%', '↓ 0.7%', '↓ 60.6%'
        ],
        // 2011-2016 — sharp rises almost everywhere, crisis accelerating into peak
        [
          '↑ 38.4%', '↑ 34.3%', '↑ 103.4%',
          '↑ 64.6%', '↑ 46.1%', '↑ 9.7%',
          '↑ 18.6%', '↑ 34.7%', '↑ 19.6%',
          '↑ 60.6%', '↑ 20.5%', '↑ 48.3%', '↓ 18.2%'
        ]
      ],

      fill: {
        // Orange = rising, blue = falling
        // 2011-2016 column is almost entirely orange — crisis at its peak
        color: [
          ['white','white','white','white','white','white','white','white','white','white','white','white','white'],
          // 2006-2011 — mixed
          ['#fde8d8','#fde8d8','#d4e4f7',
           '#fde8d8','#fde8d8','#fde8d8',
           '#fde8d8','#fde8d8','#fde8d8',
           '#d4e4f7','#d4e4f7','#d4e4f7','#d4e4f7'],
          // 2011-2016 — almost all orange
          ['#fde8d8','#fde8d8','#fde8d8',
           '#fde8d8','#fde8d8','#fde8d8',
           '#fde8d8','#fde8d8','#fde8d8',
           '#fde8d8','#fde8d8','#fde8d8','#d4e4f7']
        ]
      },

      font: {
        size: [13, 13, 13],
        family: 'Open Sans, sans-serif',
        color: ['#444444', '#333333', '#333333']
      },
      align: 'left',
      line: { color: '#dddddd', width: 1 },
      height: 30
    }
  };

  const layout = {
    margin: { l: 20, r: 20, t: 20, b: 20 },
    font: { family: 'Open Sans, sans-serif' }
  };

  // Draws into chart-table-v1 — different div to the full table (chart-table)
  Plotly.newPlot('chart-table-v1', [trace], layout);
}
