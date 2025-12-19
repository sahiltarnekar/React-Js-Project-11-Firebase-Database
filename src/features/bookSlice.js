import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Api from '../Component/Api'
export const addBook=createAsyncThunk('/addBook',async(data)=>{
    // console.log(data)
     try{
            const res=await Api.post('/book',data)
    // console.log(res.data)
         return res.data
     }catch(error){
        console.log(error)
     }
})

export const viewBook =createAsyncThunk('/viewBook',async()=>{
   try{
       const res= await Api.get('/book')
   return res.data 
   }catch(error){
    console.log(error)
   }
//    console.log("done")
    
})

export const deletBook=createAsyncThunk('/deleteBook',async(id)=>{
// Console.log(id)
// alert(id)
// console.log(id)
const res=await Api.delete(`/book/${id}`)
return res.data 
})

export const UpdateBook=createAsyncThunk('/UpdateBook',async(data)=>{
    const{id}=data
    // console.log(data)
    const res=await Api.put(`/book/${id}`,data)
    return res.data

})

const bookSlice= createSlice({
    name:'books',
    initialState:{
        bookList:[]

        
    },
    reducers:{}, 
    extraReducers:(res)=>{
    res
    .addCase(addBook.fulfilled,(state,action)=>{
        // console.log(state.bookList)
        state.bookList.push(action.payload)
    })
    .addCase(viewBook.fulfilled,(state,action)=>{
        state.bookList=action.payload
    })
    .addCase(deletBook.fulfilled,(state,action)=>{
        const {id}=action.payload
        const filterData=state.bookList.filter(ele=>ele.id!==id)
        state.bookList=filterData
    })
    .addCase(UpdateBook.fulfilled,(state,action)=>{
       const {id}=action.payload
       const index=state.bookList.findIndex(book=>book.id==id)
       if(index!=-1){
        state.bookList[index]=action.payload 
       }
    })
    }
})

export default bookSlice.reducer