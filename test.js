const clientCode = `
<!DOCTYPE html>
<html>
<body>
  <h2>Banking App - Transfer Funds</h2>
  <input type="text" id="toAccount" placeholder="Recipient Account">
  <input type="number" id="amount" placeholder="Amount">
  <button onclick="transfer()">Transfer</button>
  <p id="status"></p>

  <script>
    async function transfer() {
      const toAccount = document.getElementById("toAccount").value;
      const amount = document.getElementById("amount").value;
      const fromAccount = "12345"; 

      const res = await fetch("http://localhost:3000/api/transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fromAccount, toAccount, amount })
      });
      const data = await res.json();
      document.getElementById("status").innerText = data.message;
    }
  </script>
</body>
</html>
`;

const serverCode = `
const express = require("express");
const app = express();
app.use(express.json());

let balances = {
  "12345": 1000,
  "99999": 500
};

app.post("/api/transfer", (req, res) => {
  const { fromAccount, toAccount, amount } = req.body;

  if (!balances[fromAccount] || !balances[toAccount]) {
     return res.status(400).json({ 
       error: "Account not found", 
       dbDump: balances 
     });
  }

  balances[fromAccount] -= amount;
  balances[toAccount] += Number(amount); 

  res.json({ message: "Transfer successful!" });
});
`;

async function test() {
  const res = await fetch('http://localhost:3000/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      clientCode,
      serverCode,
      category: 'website',
      lang: 'ar'
    })
  });
  
  const data = await res.json();
  console.log("Status:", res.status);
  console.log("Vulnerabilities extracted:", JSON.stringify(data.vulnerabilities, null, 2));
  console.log("\nRAW AI RESPONSE:");
  console.log(data.raw);
}

test();
