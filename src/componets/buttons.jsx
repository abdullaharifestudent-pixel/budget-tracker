import './all.css'
import {useContext} from 'react'
import { BudgetContext } from './budgetContext'


function buttons(){
    const { isIncome, setIsIncome, isExpence, setisExpene, arr, addTomap, active, setActive, eventTrigar} = useContext(BudgetContext)

return(
    <>
    <div className="buttons">
    <button
     className={isIncome ? "incombtn" : "incom" }
     onClick={() =>setIsIncome(true) }
     onDoubleClick={()=>setIsIncome(false)}> Income</button>
    <button className={isExpence ? "expencebtn" : "Expense"}
     onClick={() =>setisExpene(true)}
     onDoubleClick={()=>setisExpene(false)}>Expence</button>
    </div>
    <div className="addd">
    <button className={active ? "addactive":"addbtn"} 
    onClick={addTomap}>+add transaction</button>
    </div>
    </>
)
}

export default buttons