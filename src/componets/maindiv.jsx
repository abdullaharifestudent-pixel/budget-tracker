import './all.css'
import Header from './header'
import AllDemo from './allDemo'
import Inputs from './inputs'
import Buttons from './buttons'
import Transactions from './transaction'
import { BudgetContext } from './budgetContext'
import { useState , useEffect} from 'react'
import Charts from './charts'


function readStoredArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function Main() {
  const [name, setName] = useState(()=>{
  return localStorage.getItem('storeName') || ''})
  const [amount, setAmount] = useState('')
  const [arr, setArr] = useState(() => readStoredArray('transactions'))
  const [isIncome, setIsIncome] = useState(false)
  const [isExpence, setisExpene] = useState(false)
  const [allarr, setAllarr] = useState(() => readStoredArray('transactionHistory'))
  const [color , setColor] = useState('#172D32')
  const [active , setActive] = useState(false)
  const [carr, setCarr] = useState(() => {
    try {
      const savedCarr = localStorage.getItem('saveAmount');
      return savedCarr ? JSON.parse(savedCarr) : []; 
    } catch (error) {
      console.error('Error parsing saveAmount from localStorage:', error);
      return []; 
    }
  });
  const [open , setOpen] = useState(false)

  function eventTrigar(e) {
    if (e.key !== 'Enter' || amount.length === 0 || name.trim().length === 0) return 

    setArr((currentArr) => [
      ...currentArr,
      {
        id: Date.now(),
        name: name.trim(),
        des: amount,
        isincome: isIncome,
        isexpenece: isExpence
      }
    ])
    setisExpene(false)
    setIsIncome(false)
    setName('')
    setActive(false)
    setAmount('')
    setActive(true)
  }

  function addTomap() {
    setAllarr([...arr])
    setActive(false)
  }
  
  const totali = arr
    .filter((item) => item.isincome)
    .reduce((sum, item) => sum + Number(item.des), 0)
  const totale = arr
    .filter((item) => item.isexpenece)
    .reduce((sum, item) => sum + Number(item.des), 0)
  const total = totali - totale



  useEffect(() => {
    localStorage.setItem('saveAmount', JSON.stringify(carr)); // Save carr as a JSON string
  }, [carr]);
  function amountFunction(){
    setCarr([...carr , {ctotal:total , cin:totali , cexs:totale}])
  }
  
  const ctotals = Array.isArray(carr)
  ? carr.reduce((sum, item) => sum + Number(item.ctotal || 0), 0)
  : 0;

const cins = Array.isArray(carr)
  ? carr.reduce((sum, item) => sum + Number(item.cin || 0), 0)
  : 0;

const cexss = Array.isArray(carr)
  ? carr.reduce((sum, item) => sum + Number(item.cexs || 0), 0)
  : 0;



  function deleteTask(id) {
    setArr((current) => current.filter((item) => item.id !== id))
    setAllarr((current) => current.filter((item) => item.id !== id))
  }
    useEffect(() => {
     localStorage.setItem('storeName', name)
  }, [name])
    useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(arr))
  }, [arr])
  useEffect(() => {
    localStorage.setItem('transactionHistory', JSON.stringify(allarr))
  }, [allarr])

function zerof(){
      setCarr([])
       setArr([])
    //    setAllarr([])
}


  const contextValue = {
    zerof,
    budget: total,
    name,
    setName,
    amount,
    setAmount,
    arr,
    allarr,
    isIncome,
    setIsIncome,
    isExpence,
    setisExpene,
    addTomap,
    eventTrigar,
    totali,
    totale,
    deleteTask,
    color,
    setColor,
    active,
    setActive,
    carr,
    setCarr,
    amountFunction,
    ctotals,
    cins,
    cexss,
    open,
    setOpen
  }

  console.log(carr)
  return (
    <BudgetContext.Provider value={contextValue}>
      <div className="main" style={{backgroundColor:color}}>
        <Header />
        <AllDemo />
        <Inputs />
        <Buttons />
        <Transactions />
        <Charts/>
      </div>
    </BudgetContext.Provider>
  )
}

export default Main
