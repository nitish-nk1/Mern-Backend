const asyncHandler = (fn) => async(req,res,next)=> {
    try{
        await fn(req,res,next)
    }catch(error){
        res.status(err.statusCode || 500).json({
            success:false,
            message:err.message
        })
    }

}


const asyncHandleer =(requestHandler) =>{
    (req,res,next)=>{
        Promise.resolve(requestHandler(req,res,next)).catch((err)=> next(err))
    }

}



export{ asyncHandleer}