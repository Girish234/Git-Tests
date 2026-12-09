const express =require('express');
const app=express();
app.get("/",(req,res)=>{
    res.json(
    [
        {
            id:1,
            employeeName:"Girish",
            employeeSalary:50000
        },
          {
            id:2,
            employeeName:"naba",
            employeeSalary:60000
        },
          {
            id:3,
            employeeName:"OK&*",
            employeeSalary:450000
        },


    ]
    )
})
app.listen(3000,()=>{
    console.log("App is running on 3000")
})