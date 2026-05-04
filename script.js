let API = "http://localhost:5000/leads";

async function getLeads() {
  let res = await fetch(API);
  let data = await res.json();
  displayLeads(data);
}

async function addLead() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  if (!name || !email) {
  alert("Please fill all fields");
  return;
}
  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email })
  });
document.getElementById("name").value = "";
document.getElementById("email").value = "";
  getLeads();
}
function displayLeads(leads) {
  let list = document.getElementById("leadList");
  list.innerHTML = "";

  leads.forEach((lead) => {
    let row = `
      <tr>
        <td>${lead.name}</td>
        <td>${lead.email}</td>
        <td>${lead.status}</td>
        <td>
          <input 
            value="${lead.notes || ''}" 
            onchange="saveNote('${lead._id}', this.value)">
        </td>
        <td>
  <select onchange="updateStatus('${lead._id}', this.value)">
    <option ${lead.status === "New" ? "selected" : ""}>New</option>
    <option ${lead.status === "Contacted" ? "selected" : ""}>Contacted</option>
    <option ${lead.status === "Converted" ? "selected" : ""}>Converted</option>
  </select>
</td>
      </tr>
    `;
    list.innerHTML += row;
  });
}

async function updateStatus(id, status) {
  await fetch(API + "/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });

  getLeads();
}


async function deleteLead(id) {
  await fetch(API + "/" + id, {
    method: "DELETE"
  });

  getLeads();
}
async function saveNote(id, note) {
  await fetch(API + "/" + id + "/notes", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ notes: note })
  });
}
getLeads();