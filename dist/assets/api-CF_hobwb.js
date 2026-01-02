async function s(n,e={}){return(await fetch(`undefined${n}`,{headers:{"Content-Type":"application/json",...e.headers},...e})).json()}export{s as a};
