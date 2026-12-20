import './all.css'
import { useContext } from 'react';
import { BudgetContext } from './budgetContext'

// import './demo.css'
// import '../App.css'



function AllShow(){
  const { budget, totali, totale ,zero, zerof, color, setColor,carr,setCarr,total} = useContext(BudgetContext)

// console.log(color)
return(
    <div className="alldemo" >
    
    <div className="allcontent" carr={carr}>
<h5 className="h5">Total balance</h5> 
{carr.map((item)=>{
  return (<h1 key={item.value}>{item.ctotal}</h1>)
})}
<div className="alltracker">


  <div className="inp">
      <button className="resetbtn" onClick={zerof}>reset</button>
      <input type='color' value={color} onChange={(e)=>setColor(e.target.value)} className='color-input'></input>
  </div>
  
<div className="income">
<div className="i">
    <svg width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" className="ii">
      <path d="M3 17l6-6 4 4 8-8"/>
      <path d="M15 7h6v6"/>
    </svg>
<h6>Income</h6>
</div>
{carr.map((item)=>{
  return (<h2 key={item.value}>{item.cin}</h2>)
})}
</div>
<div className="expence">
<div className="e">
<svg width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" className="ee">
      <path d="M3 7l6 6 4-4 8 8"/>
      <path d="M15 17h6v-6"/>
    </svg>
<h6>Expenses</h6>
</div>
{carr.map((item)=>{
  return (<h1 key={item.value}>{item.cexs}</h1>)
})}
</div>
</div>
    </div>
    </div>
)}

export default AllShow