async function a2uTest(){
  if(!user){ alert("Login first"); return; }
  alert("Sending A2U to UID: " + (user.uid || user.id));
  const res = await fetch('/api/a2u', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ uid: user.uid || user.id, amount: 0.001, memo: "OMGRV A2U Test" })
  });
  const data = await res.json();
  alert(JSON.stringify(data));
}
