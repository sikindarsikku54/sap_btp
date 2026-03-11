const cds=require('@sap/cds');
const { SELECT, UPDATE } = require('@sap/cds/lib/ql/cds-ql');

module.exports=cds.service.impl( function (){

  const {Students} =this.entities;

  this.on('StudentApprove',async(req)=>{

    const {ID} =req.data;

    let existing= await SELECT.one.from(Students).where({ID:ID});

    if(! existing) req.error(`with this ID ${ID} User Does not Exist to Approve`);

    //if User is there

         await UPDATE(Students)
         .set({status:"Approved"})
         .where({ID:existing.ID})

     // retun
     
     console.log(`User ${existing.name} is Approved`)
     return;
  })
})