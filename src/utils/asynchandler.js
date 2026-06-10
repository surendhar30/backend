const asyncHandler = (requestHandler) => {
         (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
    };
};





export {asynchandler}

/*const asynchandler= (fn) => async (req, res, next)=>{
    try{
        await fn(req,res,next)
    }
    catch(error){
        res.status(err.code || 500({
            success:false,
            message:err.message
        }))
    }
}*/