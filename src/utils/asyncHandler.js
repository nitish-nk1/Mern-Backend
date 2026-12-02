// const asyncHandler = (fn) => async(req,res,next)=> {
//     try{
//         await fn(req,res,next)
//     }catch(error){
//         res.status(error.statusCode || 500).json({
//             success:false,
//             message:error.message
//         })
//     }

// }


const asyncHandleer =(requestHandler) =>{
    (req,res,next)=>{
        Promise.resolve(requestHandler(req,res,next)).catch((err)=> next(err))
    }

}



export{ asyncHandleer}