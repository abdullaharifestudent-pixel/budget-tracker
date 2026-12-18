import './all.css'
import {useContext} from 'react'
import { BudgetContext } from './budgetContext'

function inputs(){
const { eventTrigar, setName, name, amount, setAmount, open, setOpen} = useContext(BudgetContext)

return(
    <div className="allin">
    <div className='ch'>
    <h3 className='res'>Add transaction</h3>
    <div className='chbt'>
    <button className='inch' onClick={()=>setOpen(true)}>check chart</button>
    </div>
    </div>
    <div className="inputs"  amount="income">
        <input type="text" onKeyDown={eventTrigar} value={name}
         onChange={(e)=>setName(e.target.value)} placeholder="Description eg:(egg , milk)" className="input"/>
    <input type="number" onKeyDown={eventTrigar} value={amount}
     onChange={(e)=>setAmount(e.target.value)} placeholder="Amount ($)" 
     className="input"/>
    </div>
    </div>
)
}

export default inputs