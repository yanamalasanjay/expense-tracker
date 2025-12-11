#!/usr/bin/env node
const fs=require('fs');
const path=require('path');
const dataFilePath=path.join(__dirname,'expenses.json');
const args=process.argv.slice(2);
function fileExists()
{
  if(!fs. existsSync(dataFilePath))
  {
    fs.writeFileSync(dataFilePath,JSON.stringify([],null,2 ),'utf-8' );
    console.log('Created new expenses.json file.'); 
  }
}
fileExists();
const data=fs.readFileSync(dataFilePath,'utf-8' );
let expenses=JSON.parse(data);
const command=args[0];
if(command==='add')
{
  const description=args[2];
  const amount=parseFloat(args[4]);
  const date=args[5]||new Date().toISOString().split('T')[0];
  const id=expenses.length+1;
  if(!description||isNaN(amount))
  {
    console.log('please give valid description and amount.');
    process.exit(1);
  }
  const expense={id:id,description:description,amount:amount,date:date};
  expenses.push(expense);
  fs.writeFileSync(dataFilePath,JSON.stringify(expenses,null,2),'utf-8' );
  console.log('Expense added successfully.');
}
else if(command==='list')
{
  if(expenses.length===0)
  {
    console.log('No expenses found.');
  }
  else{
    console.log('Expenses:\n');
    expenses.forEach((expense)=>{
      console.log(`ID: ${expense.id}\nDescription: ${expense.description}\nAmount: $${expense.amount.toFixed(2)}\nDate: ${expense.date}\n`); 
    })
  }
}
else if(command==='delete')
{
  const id=parseInt(args[2]);
  const index=expenses.findIndex((expense)=>expense.id===id);
  if(index===-1)
  {
    console.log('Expense not found.');
    process.exit(1);
  }
  expenses.splice(index,1);
  fs.writeFileSync(dataFilePath,JSON.stringify(expenses,null,2),'utf-8' );
  console.log('Expense deleted successfully.'); 
}
else if(command==='summary')
{
  if(args[1]===undefined)
  {
    const total=expenses.reduce((sum,expense)=>sum+expense.amount,0);
    console.log(`Total Expenses: $${total.toFixed(2)}`);
  }
  else{
    const monthIndex=args.indexOf('--month');
    if(monthIndex!==-1)
    {
      const month=args[2];
      const currentYear=new Date().getFullYear();
      const monthPadded=month.padStart(2,'0');
      const datePrefix=`${currentYear}-${monthPadded}`;
      const total=expenses.filter((expense)=>expense.date.startsWith(datePrefix)).reduce((sum,expense)=>sum+expense.amount,0);
      console.log(`Total Expenses for month ${month}: $${total.toFixed(2)}`);
    }
  }

}







