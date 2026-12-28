module.exports = async function handler(req, res){
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if(req.method === 'OPTIONS'){
    return res.status(200).end();
  }

  try{
    // 1. Try to get UID from EVERYWHERE - PiNet strips body, so query is safest
    let uid = null;
    let amount = 0.001;
    let memo = "OMGRV A2U Test";

    // From URL query ?uid=...
    if(req.query){
      if(req.query.uid) uid = req.query.uid;
      if(req.query.amount) amount = parseFloat(req.query.amount);
      if(req.query.memo) memo = req.query.memo;
    }

    // From body
    let body = req.body;
    if(typeof body === 'string'){
      try{ body = JSON.parse(body); }catch(e){ body = {}; }
    }
    if(body){
      if(!uid && body.uid) uid = body.uid;
      if(body.amount) amount = body.amount;
      if(body.memo) memo = body.memo;
    }

    // Debug - what did we receive?
    if(!uid){
      return res.status(400).json({
        error: 'No UID received',
        debug_query: req.query,
        debug_body: body,
        debug_url: req.url
      });
    }

    const API_KEY = process.env.PI_API_KEY;
    if(!API_KEY){
      return res.status(500).json({ error: 'No PI_API_KEY in Vercel' });
    }

    const r = await fetch('https://api.minepi.com/v2/payments', {
      method: 'POST',
      headers: {
        'Authorization': 'Key ' + API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: amount,
        memo: memo,
        metadata: {},
        uid: uid
      })
    });

    const data = await r.json();
    return res.status(200).json(data);

  }catch(e){
    return res.status(500).json({ error: e.message });
  }
}
