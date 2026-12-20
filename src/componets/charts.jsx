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
  // Register the scales and bar element required for bar charts
  ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);
  
  function BudgetChart() {
    const { open, setOpen, cins, cexss,totali,totale,total } = useContext(BudgetContext);
  
    const totall = totali + totale;
    // console.log(totall)
    const incomePercent = totall > 0 ? Math.round((totali /58) * 100) : 0;
    const expensePercent = totall > 0 ? Math.round((totale / 58) * 100) : 0;
  
    // console.log(incomePercent,expensePercent)
    const data = {
      labels: ['Income', 'Expense',],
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
        scales: {
          y: {
            min: 0,
            max: 80,
            ticks: {
              stepSize: 15,
              color: '#ffffff', // Left axis percentages (0%, 20%, etc.)
              callback: (value) => `${value}%`,
            },
            grid: {
              color: 'rgba(255, 255, 255, 0.15)',
            },
            border: {
              color: '#ffffff', // Left vertical axis line
            },
          },
          x: {
            ticks: {
              color: '#ffffff', // Bottom "Income" and "Expense" labels
              font: {
                size: 8,
                // weight: 'bold',
              },
            },
            grid: {
              display: false,
            },
            border: {
              color: '#ffffff', // Bottom horizontal axis line
            },
          },
        },
        plugins: {
          legend: {
            display: false,
            labels: {
              color: '#ffffff', // Top legend text if you set display: true
            },
          },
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
          <div style={{ width: '100%', maxWidth: '400px', margin: '0 auto' }} >
            <Bar data={data} options={options} className='chartt'/>
          </div>
        </div>
      </div>
    );
  }
  
  export default BudgetChart;
  