// Helpers to compute balances from expenses and settlements
export function computeBalances(expenses, splits, settlements){
  // balances[userId] = net amount owed (+ means others owe them, - means they owe)
  const balances = {};
  const add = (id, amt)=> balances[id] = (balances[id]||0) + amt;

  // For each expense: payer pays total amount; each split user owes share_amount
  for(const e of expenses){
    add(e.payer_id, e.amount); // payer paid out
  }
  for(const s of splits){
    add(s.user_id, -s.share_amount); // user owes their share
  }
  // Settlements reduce payer balance and increase payee balance
  for(const t of settlements){
    add(t.payer_id, -t.amount);
    add(t.payee_id, t.amount);
  }
  return balances;
}

export function simplifyDebts(balances){
  const debtors = [], creditors = [];
  Object.entries(balances).forEach(([uid, amt])=>{
    const a = Math.round(amt*100)/100;
    if(a > 0.009) creditors.push({user_id:+uid, amount:a});
    else if(a < -0.009) debtors.push({user_id:+uid, amount:-a});
  });
  debtors.sort((a,b)=>b.amount-a.amount);
  creditors.sort((a,b)=>b.amount-a.amount);

  const transfers = [];
  let i=0, j=0;
  while(i<debtors.length && j<creditors.length){
    const pay = Math.min(debtors[i].amount, creditors[j].amount);
    transfers.push({from:debtors[i].user_id, to:creditors[j].user_id, amount:+(pay.toFixed(2))});
    debtors[i].amount -= pay;
    creditors[j].amount -= pay;
    if(debtors[i].amount <= 0.009) i++;
    if(creditors[j].amount <= 0.009) j++;
  }
  return transfers;
}
