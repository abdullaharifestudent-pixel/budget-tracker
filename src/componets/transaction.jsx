import './all.css'
import {useContext} from 'react'
import { BudgetContext } from './budgetContext'
import { FaTrash } from 'react-icons/fa'


function transaction(){

const { allarr, deleteTask, } = useContext(BudgetContext)

return(
    <div className="transaction">
    <div className="tra-header">
    <h3>History</h3>
    <p><span>{allarr.length}</span>Transactions</p>
    </div>
    <div className="evers">
    


{allarr.map((value)=>{
    return(
        <div key={value.id}>
        <div className={value.isincome ? "active-expence" : "active-income"}>
    <div className="name" >
        <div className="name-div">
    <h4>{value.name}</h4> 
            </div>
    <h5></h5>
    </div>
    <div className="amount">
    <h4>${value.des}</h4>
<button className="deletebtn" onClick={() => deleteTask(value.id)}>
  <FaTrash color='white'/>
</button>
    </div>
    </div>
    </div>
    )
})}

</div>

    </div>
)
}

export default transaction




