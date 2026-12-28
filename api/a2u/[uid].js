module.exports = async function handler(req, res){
  res.setHeader('Access-Control-Allow-Origin', '*');
  if(req.method === 'OPTIONS') return res.status(200).end();
  try{
    const uid = req.query.uid; // Vercel puts [uid] from path here
    const amount = 0.001;
    const memo = "OMGRV A2U Test";
    const API_KEY = process.env.PI_API_KEY;

    if(!uid) return res.status(400).json({ error: 'No UID in path', query: req.query, url: req.url });
    if(!API_KEY) return res.status(500).json({ error: 'No PI_API_KEY' });

    const r = await fetch('https://api.minepi.com/v2/payments', {
      method: 'POST',
      headers: { 'Authorization': 'Key ' + API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: amount, memo: memo, metadata: {}, uid: uid })
    });
    const data = await r.json();
    return res.status(200).json(data);
  }catch(e){
    return res.status(500).json({ error: e.message });
  }
}
