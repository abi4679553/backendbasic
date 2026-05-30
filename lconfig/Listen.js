const Listen = (app) =>{
app.listen(process.env.PORT,()=>{
    console.log(`server is running on port ${process.env.PORT}`)
})
};

module.exports = Listen;