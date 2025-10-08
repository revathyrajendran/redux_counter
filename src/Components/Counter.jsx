import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decreament, increament , increaseByAmount, reset } from '../Redux/counterSlice'

function Counter() {
  //to select state from redux storage
  const {count} =useSelector(state=>state.counterReducer)
  const dispatch = useDispatch()
  const inputIncre = useRef()
  //increament bu input value
  const handleAmount=()=>{
    if(inputIncre.current.value){
          dispatch(increaseByAmount(+inputIncre.current.value))
    }else{
      alert('Enter a  amount!')
    }
  }
  return (
    <>
   <div className='container-fluid'>
        <div style={{ backgroundColor: "black", minHeight: "100vh" , overflowY:"auto" }}>
              <div className="row " >
            <div className="col-4"></div>
            {/*Counter in the middle of screen */}
             <div className="col-4  m-5 ">
                <div className="border border-2 p-4">
                    <h3 className='text-center text-white'>Redux Counter</h3>
                    <h1 className='text-center text-white' style={{fontSize:"150px"}}>{count}</h1>

                    {/* Keys to increase , decrease and rest counter values */}
                    <div className="d-flex justify-content-between m-3">
                        <button onClick={()=>dispatch(increament())} className="btn btn-success p-2"> Increament</button>
                        <button onClick={()=>dispatch(reset())}  className="btn btn-danger p-2"> Reset</button>
                        <button onClick={()=>dispatch(decreament())} className="btn btn-warning p-2">Decreament</button>
                           
                    </div>
                    {/*Value bar and key */}
                    <div className="d-flex">
                        <input ref={inputIncre} type="text" className='me-2 form-control' placeholder='Increament By Amount' />
                        <button onClick={handleAmount} className="btn btn-primary p-1">Increament By Amount</button>
                    </div>
                </div>
                     
             </div>
             <div className="col-4"></div></div>
    
        </div>
   </div>
    </>
    
  )
}

export default Counter