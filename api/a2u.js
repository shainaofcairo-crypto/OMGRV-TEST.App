module.exports = async function handler(req, res){
  if(req.method !== 'POST'){
    return res.status(405).json({error:'POST only'});
  }
  try{
    let body = req.body;
    if(typeof body === 'string'){
      try{ body = JSON.parse(body); }catch(e){ body = {}; }
    }
    body = body || {};
    const uid = body.uid;
    const amount = body.amount || 0.001;
    const memo = body.memo || "OMGRV A2U Test";
    const API_KEY = process.env.PI_API_KEY;

    if(!uid) return res.status(400).json({error:'No UID received, got: ' + JSON.stringify(body)});
    if(!API_KEY) return res.status(500).json({error:'No PI_API_KEY in Vercel'});

    const r = await fetch('https://api.minepi.com/v2/payments', {
      method: 'POST',
      headers: { 'Authorization': 'Key ' + API_KEY, 'Content-Type':'application/json' },
      body: JSON.stringify({ amount: amount, memo: memo, metadata: {}, uid: uid })
    });
    const data = await r.json();
    return res.status(200).json(data);
  }catch(e){
    return res.status(500).json({error: e.message});
  }
}
