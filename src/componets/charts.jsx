import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
  } from 'chart.js';
  import { Bar } from 'react-chartjs-2';
  import { useContext } from 'react';
  import { BudgetContext } from './budgetContext';
  import './all.css'
  
  ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);
  
  // Custom plugin to draw straight lines from each bar's top to the Y-axis
  const barGuideLines = {
    id: 'barGuideLines',
    afterDatasetsDraw(chart) {
      const { ctx, scales } = chart;
      const yAxisLeft = scales.x.left; // X position of the vertical Y-axis line
      const meta = chart.getDatasetMeta(0);
      const colors = ['#22c55e', '#ef4444'];
  
      meta.data.forEach((bar, index) => {
        const value = chart.data.datasets[0].data[index];
        if (!value || value <= 0) return;
  
        const barTopY = bar.y;
        const barLeftX = bar.x - bar.width / 2;
  
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = colors[index];
        ctx.lineWidth = 2;
        // Uncomment the next line if you want a dashed line instead of solid:
        ctx.setLineDash([5, 4]);
        ctx.moveTo(yAxisLeft, barTopY); // Start at the Y-axis
        ctx.lineTo(barLeftX, barTopY);  // Draw straight to the left edge of the bar
        ctx.stroke();
        ctx.restore();
      });
    },
  };
  
  function BudgetChart() {
    const { open, setOpen, cins, cexss,totali,totale,total } = useContext(BudgetContext);
  
    const totall = totali + totale;
    // console.log(totall)
    const incomePercent = totall > 0 ? Math.round((totali /totall) * 100) : 0;
    const expensePercent = totall > 0 ? Math.round((totale / totall) * 100) : 0;
  
    const data = {
      labels: ['Income', 'Expense'],
      datasets: [
        {
          label: 'Percentage (%)',
          data: [incomePercent, expensePercent],
          backgroundColor: ['#22c55e', '#ef4444'],
          barThickness: 50,
        },
      ],
    };
  
    const options = {
      indexAxis: 'x',
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          min: 0,
          max: 100,
          ticks: {
            stepSize: 20,
            color: '#ffffff',
            callback: (value) => `${value}%`,
          },
          grid: {
            display: false, // Hides default gray grid lines so your custom lines stand out
          },
          border: {
            color: '#ffffff',
          },
        },
        x: {
          ticks: {
            color: '#ffffff',
            font: { size: 13, weight: 'bold' },
          },
          grid: {
            display: false,
          },
          border: {
            color: '#ffffff',
          },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => `${context.raw}%`,
          },
        },
      },
    };
  
    return (
      <div className="charts" style={{ display: open ? 'block' : 'none' }}>
        <header className="clheader">
          <h3>charts</h3>
          <button onClick={() => setOpen(false)}>x</button>
        </header>
        <div className="main-charts">
          <div style={{ width: '100%', height: '220px', maxWidth: '400px', margin: '0 auto' }}>
            <Bar data={data} options={options} plugins={[barGuideLines]} />
          </div>
        </div>
      </div>
    );
  }
  
  export default BudgetChart;
  