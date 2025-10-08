import { createSlice } from "@reduxjs/toolkit";

 const counterSlice = createSlice({
    name:'counter',
    initialState:{
        count:0
    },
    reducers:{
        increament :(state)=>{
            state.count+=1
        },
        decreament : (state)=>{
           state.count -=1
        },
        reset:(state)=>{
          return {...state,count:0}
        },
        increaseByAmount:(state,actionByCounter)=>{
            state.count += actionByCounter.payload 
        }
    }
})
export const {increament,decreament,reset,increaseByAmount } = counterSlice.actions
export default counterSlice.reducer