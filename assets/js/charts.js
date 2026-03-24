var barOptions = {
  series: [
    {
      name: 'الألعاب',
      data: [44, 55, 57, 56, 61, 58, 63, 60, 66]
    },
    {
      name: 'الطلبات',
      data: [76, 85, 101, 98, 87, 105, 91, 114, 94]
    },
    {
      name: 'الإيرادات',
      data: [35, 41, 36, 26, 45, 48, 52, 53, 41]
    }
  ],
  chart: {
    type: 'bar',
    height: 340,
    foreColor: '#94a3b8',
    toolbar: { show: false }
  },
  colors: ['#38bdf8', '#22c55e', '#f59e0b'],
  plotOptions: {
    bar: {
      columnWidth: '42%',
      borderRadius: 6,
      borderRadiusApplication: 'end'
    }
  },
  dataLabels: { enabled: false },
  stroke: { show: false },
  grid: {
    borderColor: 'rgba(148,163,184,0.12)',
    strokeDashArray: 4
  },
  xaxis: {
    categories: ['Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct']
  },
  legend: {
    position: 'bottom',
    labels: { colors: '#94a3b8' }
  },
  tooltip: { theme: 'dark' }
};

var barChart = new ApexCharts(
  document.querySelector("#chart"),
  barOptions
);
barChart.render();



var donutOptions = {
  series: [44, 55, 13, 33],
  chart: {
    type: 'donut',
    height: 300, // ⬅ ثابت ومضبوط
    foreColor: '#94a3b8',
    toolbar: { show: false },
    offsetY: 0
  },
  labels: ['ألعاب', 'إكسسوارات', 'معدات', 'عروض'],
  colors: ['#38bdf8', '#22c55e', '#f59e0b', '#ef4444'],
  plotOptions: {
    pie: {
      donut: {
        size: '70%', // ⬅ أصغر شوي = أريح بصريًا
        labels: {
          show: true,
          name: {
            show: true,
            fontSize: '13px',
            color: '#94a3b8'
          },
          value: {
            show: true,
            fontSize: '22px',
            fontWeight: 700,
            color: '#ffffff'
          },
          total: {
            show: true,
            label: 'إجمالي المبيعات',
            fontSize: '13px',
            color: '#e5e7eb'
          }
        }
      }
    }
  },
  stroke: {
    width: 4,
    colors: ['#0b1220']
  },
  dataLabels: {
    enabled: false
  },
  legend: {
    position: 'bottom',
    offsetY: 8,
    fontSize: '12px',
    labels: { colors: '#94a3b8' },
    markers: {
      width: 10,
      height: 10,
      radius: 10
    }
  },
  tooltip: {
    theme: 'dark'
  },

  responsive: [
  {
    breakpoint: 992,
    options: {
      chart: {
        height: 300
      },
      plotOptions: {
        bar: {
          columnWidth: '55%'
        }
      }
    }
  },
  {
    breakpoint: 576,
    options: {
      chart: {
        height: 250
      },
      legend: {
        position: 'bottom'
      }
    }
  }
]

};

new ApexCharts(
  document.querySelector("#chart1"),
  donutOptions
).render();