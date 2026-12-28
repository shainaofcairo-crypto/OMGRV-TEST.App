export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({error:'POST only'});
  const { wallet, amount, memo } = req.body;
  const API_KEY = process.env.PI_API_KEY;
  const r = await fetch('https://api.minepi.com/v2/payments', {
    method: 'POST',
    headers: { 'Authorization': `Key ${API_KEY}`, 'Content-Type':'application/json' },
    body: JSON.stringify({ payment: { amount: amount, memo: memo || "OMGRV A2U Test", metadata: {}, uid: wallet }, to_address: wallet })
  });
  const data = await r.json();
  return res.status(200).json(data);
}
