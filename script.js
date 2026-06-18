let leads = JSON.parse(localStorage.getItem("leads")) || [];

function saveLeads() {
    localStorage.setItem("leads", JSON.stringify(leads));
}

function addLead() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let source = document.getElementById("source").value;

    if(name === "" || email === "" || source === "") {
        alert("Please fill all fields");
        return;
    }

    let lead = {
        name: name,
        email: email,
        source: source,
        status: "New"
    };

    leads.push(lead);

    saveLeads();
    displayLeads();

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("source").value = "";
}

function displayLeads() {

    let leadList = document.getElementById("leadList");

    leadList.innerHTML = "";

    leads.forEach((lead,index)=>{

        leadList.innerHTML += `
        <tr>
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.source}</td>

            <td>
                <select onchange="updateStatus(${index}, this.value)">
                    <option value="New" ${lead.status==="New"?"selected":""}>New</option>
                    <option value="Contacted" ${lead.status==="Contacted"?"selected":""}>Contacted</option>
                    <option value="Converted" ${lead.status==="Converted"?"selected":""}>Converted</option>
                </select>
            </td>

            <td>
                <button class="delete-btn" onclick="deleteLead(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });
}

function updateStatus(index,status){
    leads[index].status = status;
    saveLeads();
}

function deleteLead(index){
    leads.splice(index,1);
    saveLeads();
    displayLeads();
}

displayLeads();