import './all.css'
import Header from './header'
import AllDemo from './allDemo'
import Inputs from './inputs'
import Buttons from './buttons'
import Transactions from './transaction'
import { BudgetContext } from './budgetContext'
import { useState , useEffect} from 'react'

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
  const [color , setColor] = useState('#16834F')
  const [active , setActive] = useState(false)
  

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
  console.log(arr)
  console.log(allarr)
console.log("active value is:",active)
  const totali = arr
    .filter((item) => item.isincome)
    .reduce((sum, item) => sum + Number(item.des), 0)
  const totale = arr
    .filter((item) => item.isexpenece)
    .reduce((sum, item) => sum + Number(item.des), 0)
  const total = totali - totale
  console.log("totale is :",totale)
  console.log("totali is :",totali)


  function deleteTask(id) {
    // setArr((current) => current.filter((item) => item.id !== id))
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
    setActive
  }

  return (
    <BudgetContext.Provider value={contextValue}>
      <div className="main">
        <Header />
        <AllDemo />
        <Inputs />
        <Buttons />
        <Transactions />
      </div>
    </BudgetContext.Provider>
  )
}

export default Main
