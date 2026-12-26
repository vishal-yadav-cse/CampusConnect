console.log("JavaScript loaded");
// Get the button from HTML
// const startBtn =
// document.getElementById("startBtn");

// // Add click functionality
// startBtn.addEventListener("click",
// function() {

//     alert("Welcome to CampusConnect!");

// });

let applications =
JSON.parse(localStorage.getItem("applications")) || [
    { company: "Google", status:
"Applied" },
    { company: "Microsoft", status:
"Interview" },
    {company: "Amazon", status:
"Selected" },
    {company: "Infosys", status:
"Rejected" }
];

const uniqueApplications = 
applications.filter((app, index, self) =>
{
    if (!app.company ||  !app.role) return
true;

    return index === self.findIndex(other =>

        (other.company ||
"").trim().toLowerCase() ===
        app.company.trim().toLowerCase()
&&
        (other.role ||
"").trim().toLowerCase() ===
            app.role.trim().toLowerCase()
    );
});

applications = uniqueApplications;

localStorage.setItem(
    "applications",
    JSON.stringify(applications)
);

const totalElement =
document.getElementById("totalCount");

    totalElement.textContent =
    applications.length;

document.getElementById("interviewCount")
.textContent =
applications.filter(app => 
(app.status || "").trim().toLowerCase()
=== "Interview").length;
    
document.getElementById("SelectedCount")
.textContent =
applications.filter(app =>
(app.status || "").trim().toLowerCase()
=== "Selected").length;

document.getElementById("rejectedCount")
.textContent =
applications.filter(app => 
(app.status || "").trim().toLowerCase()
=== "Rejected").length;

const applicationList =
document.getElementById("applicationList"
);
applications.sort((a, b) => {
    const order = {High: 1, Medium: 2,
Low: 3};
    return (order[a.priority] || 2) -
(order[b.priority] || 2);
});

const priorityFilter =
document.getElementById("priorityFilter")
;

priorityFilter.value =
localStorage.getItem("priorityFilter") ||
"All";

priorityFilter.addEventListener("change",
function () {

localStorage.setItem("priorityFilter",
priorityFilter.value);
    location.reload();
});

const selectedPriority =
priorityFilter.value;
localStorage.setItem
applications.forEach(app => {

if (
    selectedPriority !== "All" &&
    (app.priority || "Medium") !==
selectedPriority
) {
    return;
}
    const card =
document.createElement("div");

    card.className = "application-card";

    const deadlineStatus = (() => {
        if (!app.deadline) return "";

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const deadlineDate = new
    Date(app.deadline + "T00:00:00");

        const daysLeft = Math.round(
            (deadlineDate - today) / (1000 * 
    60 * 60 * 24)
        );

        if (daysLeft < 0) return "Expired";
        if (daysLeft === 0) return "Due Today";
        if (daysLeft === 1) return "Due Tomorrow";
        if (daysLeft <= 7) return "Deadline Soon!";

        return "";
    })();

    let deadlineClass = "";

    if (deadlineStatus.includes("Due Today"))
    {
        deadlineClass = "due-today";
    } else if (deadlineStatus.includes("Due Tomorrow")) {
        deadlineClass = "due-tomorrow";
    } else if
    (deadlineStatus.includes("Deadline Soon")) {
        deadlineClass = "deadline-soon";
    } else if
    (deadlineStatus.includes("Expired")) {
        deadlineClass = "expired";
    }

    card.innerHTML = `
        <h3>${app.company}</h3>
        <p>Role: ${app.role || "Notspecified"}</p>
        <p class="status-badge $ 
        {app.status.trim().toLowerCase()}">Status: ${app.status}</p>
        <p>Notes: ${app.notes || "No notes added"}</p>
        <p>Priority: ${app.priority || "Medium"}</p>
        <p>Deadline: ${app.deadline || "Not set"}</p>
        <p>Follow-up Date: ${app.followUpDate ||
        "Not set"}</p>
        <p style="color: ${deadlineClass ===
        'due-today' ? 'red' : deadlineClass ===
        'due-tomorrow' ? 'orange' : deadlineClass ===
        'deadline-soon' ? '#d4a000' :
        deadlineClass === 'expired' ? 'gray' :
        'inherit'};">${deadlineStatus}</p>

        <button class="edit-btn">Edit</
    button>
    `;

    card.innerHTML += `
        <button class="delete-btn">Delete</
    button>
        <button class="details-btn">ViewDetails</
    button>
        <p>BUTTON TEST</P>


    `;
    card.querySelector(".details-btn").addEventListener
("click", function () {

    const detailsBox =
document.getElementById("applicationDetails");
    const detailsContent =
document.getElementById("applicationDetailsContent");

if (!detailsBox || !detailsContent) {
    alert("details section not found!");
    return;
}

    detailsContent.innerHTML = `
        <p><b>Company:</b> ${app.company}</P>
        <p><b>Role:</b> ${app.role}</p>
        <p><b>Status:</b> ${app.status}</p>
        <p><b>Deadline:</b> ${app.deadline ||
"Not set"}</p>
        <p><b>Priority:</b> ${app.priority ||
"Medium"}</p>
        <p><b>Notes:</b> ${app.notes || "No notes added"}</p>
    `;

    detailsBox.style.display = "block";
    detailsBox.scrollIntoView({ behavior:
    "smooth"});
});

    card.querySelector(".edit-btn").addEventListener(
    "click", function() {

        // alert("Edit button clicked!");

        const newRole = prompt("Enter new job role:, app.role");
        if (newRole === null) return;

        const newStatus = prompt("Enter new status:, app.status");
        if (newStatus === null) return;
        
        const newNotes = prompt("Enter new notes:", 
        app.notes || "");
        if (newNotes === null) return;

        const newDeadline = prompt("Enter new deadline:",
        app.deadline || "");
        if (newDeadline === null) return;

        const newFollowUpDate = prompt("Enter new follow-up date:",
        app.followUpDate || "");
        if (newFollowUpDate === null) return;

        const newPriority = prompt(
            "Enter Priority (High, Medium, Low):",
            app.priority || "Medium"
        
        );
        if (newPriority === null) return;

        app.role = newRole.trim() || app.role;
        app.status = newStatus.trim() ||
        app.status;
        app.notes = newNotes.trim() || app.notes;
        app.deadline = newDeadline.trim() ||
        app.deadline;
        app.followUpDate = newFollowUpDate.trim() ||
        app.followUpDate;
        app.priority = newPriority.trim() ||
        app.priority;

        localStorage.setItem("applications",
    JSON.stringify(applications));

    updateDashboardStats();

        location.reload();
    });

    applicationList.appendChild(card);

card.classList.add("application-card");
    
card.querySelector(".delete-btn").addEventListener("click", function() {

    const index = applications.indexOf(app);
    
    if (index !== -1) {
        applications.splice(index, 1);
    }
localStorage.setItem("applications",
JSON.stringify(applications));
updateDashboardStats();
location.reload();

});


document.getElementById("totalCount").tex
tContent = applications.length;

document.getElementById("SelectedCount").
textContent=
        applications.filter(app =>
app.status === "Selected").length;

document.getElementById("interviewCount").
textContent =
        applications.filter(app =>
app.status === "Interview").length;

document.getElementById("rejectedCount").
textContent =
        applications.filter(app =>
app.status === "Rejected").length;

});

const upcomingBox =
document.getElementById("upcomingDeadlines");

const today = new Date();
today.setHours(0, 0, 0, 0);

const upcomingApps = applications
    .filter(app => {
        if (!app.deadline) return false;

        const date = new
Date(app.deadline + "T00:00:00");

        return !isNaN(date) &&
            date >= today &&
            (date - today) / (1000 *
60 * 60 * 24) <= 7;
    })
    .sort((a, b) =>
        new Date(a.deadline) - new
Date(b.deadline)
    );

upcomingBox.innerHTML = "";

if (upcomingApps.length === 0) {
    upcomingBox.textContent = "No upcoming deadlines.";
} else {
    upcomingApps.forEach(app => {
        const item =
document.createElement("p");

        item.textContent =
            app.company + " - " +
            app.role + " | Deadline: " +
            app.deadline;

        upcomingBox.appendChild(item);
    });
}

const followUpBox =
document.getElementById("followUpreminders");

const followUpApps = applications
    .filter(app => app.followUpDate && !
    app.followUpCompleted)
    .sort((a, b) =>
        new Date(a.followUpDate) - new
Date(b.followUpDate)
    );

followUpDate.innerHTML = "";

if (followUpApps.length === 0) {
    followUpBox.textContent = "No follow-up reminders.";
} else {
    followUpApps.forEach(app => {
        const item =
document.createElement("p");

        item.textContent =
        app.company + " - " +
            app.role + " | follow-up: " +
        app.followUpDate;

        const completeBtn =
        document.createElement("button");

        completeBtn.textContent = "Mark as Complete";

        completeBtn.addEventListener("click", () => {
            app.followUpCompleted = true;
            app.followUpCompletedDate = new
        Date().toLocaleDateString();
            localStorage.setItem("applications",
        JSON.stringify(applications));

            item.remove();
        });

        item.appendChild(completeBtn);

        followUpBox.appendChild(item);
    });
}
const historyBox =
        document.getElementById("followUpHistory");

        historyBox.innerHTML = "";

            const completedApps =
            applications.filter(
                app => app.followUpCompleted && !
                app.followUpHistoryDeleted
            );
        if (completedApps.length === 0) {
            historyBox.textContent = "No completed follow-ups yet.";
        } else {
            completedApps.forEach(app => {
                const historyItem =
        document.createElement("p");

                historyItem.textContent =
                    app.company + " - " + app.role +
                    " | Completed: " +
                (app.followUpCompletedDate || "Date not available");

                const deleteBtn =
            document.createElement("button");
            deleteBtn.textContent = "Delete";

            deleteBtn.addEventListener("click", () =>
            {
                app.followUpHistoryDeleted = true;
                localStorage.setItem("applications",
            JSON.stringify(applications));
                    historyItem.remove();
            });
            historyItem.appendChild(deleteBtn);

            historyBox.appendChild(historyItem);
            });
        }

const addBtn =
document.getElementById("addBtn");

addBtn.addEventListener("click",
function() {

    const company =
document.getElementById("companyName").value;

    const role =
document.getElementById("jobRole").value;
    const status =
document.getElementById("jobStatus").value;
    const notes =
document.getElementById("applicationNotes").value;
    const deadline =
document.getElementById("deadline").value;
    const followUpDate =
document.getElementById("followUpDate").value;
    const priority =
document.getElementById("priority").value;

    if(company === "" || role === ""){
            alert("please enter company name and job role!");
            return;
    }

    const alreadyExists =
    applications.some(app =>
       String(app.company || "").toLowerCase() ===
    company.trim().toLowerCase() &&
        String(app.role || "").toLowerCase() ===
    role.trim().toLowerCase()
    );
    
    console.log("Duplicate Check:", company, 
    role, applications, alreadyExists);

    if (alreadyExists) {
        alert("this application already exists!");
            return;
}

    applications.push({
        company: company,
        role: role,
        status: status,
        notes: notes,
        deadline: deadline,
        followUpDate: followUpDate,
        priority: priority,
    });
    updateDashboardStats();

    const card =
document.createElement("div");
    card.className = "application-card";

const deadlineStatus = (() => {
    if (!deadline) return "";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadlineDate = new
Date(deadline);
    deadlineDate.setHours(0, 0, 0, 0);

    const daysleft = Math.round(
        (deadlineDate - today) / (1000 *
60 * 60 * 24)
    );

    if (daysleft < 0) return "Expired";
    if (daysleft === 0) return "Due Today";
    if (daysleft === 1) return "Due Tomorow";
    if (daysleft <= 7) return "Deadline Soon!";

    return "";
})();

if (deadlineStatus === "Due Today") {
    card.style.backgroundColor =
"#ffe5e5";

} else if (deadlineStatus === "Due Tomorrow") {
    card.style.backgroundColor =
"#fff0dc";

} else if (deadlineStatus === "Deadline Soon!") {
    card.style.backgroundColor =
"#fff9d9";

} else if (deadlineStatus === "Expired")
{
    card.style.backgroundColor =
"#eeeeee";

// card.classList.add("deadline-card-expired");
}

    card.innerHTML = `
        <h3>${company}</h3>
        <p>Role: ${role}</p>
        <p>status: ${status}</p>
        <p>Notes: ${notes || "No notes added"}</p>
        <p>Deadline: ${deadline || "Not set"}</p>
        <p>Priority: ${priority || "Medium"}</p>
        <p>${deadlineStatus}</p>
        <button class="delete-btn">Delete</
    button>

        <button class="details-btn">View
        Details</button>
    `;

    const applicationList =
    document.getElementById("applicationList"
    );

localStorage.setItem("applications",
JSON.stringify(applications));

applicationList.appendChild(card);

card.querySelector(".details-btn").addEventListener
("click", function () {

alert("View Details clicked!");
    const detailsBox =
document.getElementById("applicationDetails");
    const detailsContent =
document.getElementById("applicationDetailsContent");

if (!detailsBox || !detailsContent) {
    alert("details section not found!");
    return;
}

    detailsContent.innerHTML = `
        <p><b>Company:</b> ${company}</P>
        <p><b>Role:</b> ${role}</p>
        <p><b>Status:</b> ${status}</p>
        <p><b>Deadline:</b> ${deadline ||
"Not set"}</p>
        <p><b>Priority:</b> ${priority ||
"Medium"}</p>
        <p><b>Notes:</b> ${notes || "No notes added"}</p>
    `;

    detailsBox.style.display = "block";
    detailsBox.scrollIntroView({ behavior:
    "smooth"});
});

const recentBody =
document.getElementById("recentApplicationsBody");
const row = document.createElement("tr");
row.innerHTML = `
<td>${company}</td>
<td>${role}</td>
<td>${status}</td>
`;

recentBody.prepend(row);

document.getElementById("totalCount").textContent = applications.length;

document.getElementById("SelectedCount")
.textContent =
        applications.filter(app => app.status 
=== "Selected").length;

document.getElementById("interviewCount")
.textContent =
        applications.filter(app => app.status 
=== "Interview").length;

document.getElementById("rejectedCount")
.textContent =
        applications.filter(app =>
app.status === "Rejected").length;

document.getElementById("AppliedCount")
.textContent =
applications.filter(app => 
(app.status || "").trim().toLowerCase()
=== "Applied").length;

document.getElementById("PendingCount")
.textContent =
applications.filter(app => 
(app.status || "").trim().toLowerCase()
=== "Pending").length;

document.getElementById("companyName").value
= "";

document.getElementById("jobRole").value
="";

            alert("Application Added successfully!");
        
});

// const searchInput =
// document.getElementById("searchApplication");

// searchInput.addEventListener("input",
// function () {
//     const searchValue =
// searchInput.value.toLowerCase();
//     const cards =
// document.querySelectorAll("#applicationList .application-card");

//     cards.forEach(function(card) {
//         const text =
// cards.innerText.toLowerCase();

//         if (text.includes(searchValue)) {
//             card.style.display = "";
//         } else {
//             card.style.display = "none";
//         }
//     });
// });
document.addEventListener("DOMContentLoaded", 
function () {
    console.log("DOM callback running");
    const searchInput =
document.getElementById("searchApplication");
    const statusFilter =
document.getElementById("statusFilter");

statusFilter.value =
localStorage.getItem("statusFilter") ||
"all";

    function applyFilters() {
        console.log("applyFilters called");
        const searchValue = 
    searchInput.value.toLowerCase().trim();
    console.log("Search value:",
    searchValue);
        const filterValue =
    statusFilter.value.toLowerCase();

        const cards =
    document.querySelectorAll(".application-card");

        cards.forEach(function(card) {
        
            const company =
            card.querySelector("h3")?.textContent.toLowerCase() || "";

            const role =
            card.querySelector("p")?.textContent.toLowerCase() || "";

            const text =
            card.textContent.toLowerCase();

            const matchesSearch =
            company.includes(searchValue) ||
            role.includes(searchValue);

            // const matchesStatus =
            //     filterValue === "all" ||
            //     text.includes(filterValue);
            const cardStatus =
            card.querySelector(".status-badge")
                ?.textContent.toLowerCase().replace("status:", "")
            .trim() || "";
        
            const matchesStatus =
                filterValue === "all" ||
                cardStatus === filterValue;

            card.style.display =
            matchesSearch && matchesStatus ? "" :
            "none";
        });
    }
    searchInput.addEventListener("input",
applyFilters);
console.log("Search listener working");
statusFilter.addEventListener("change",
function() {
    localStorage.setItem("statusFilter",
statusFilter.value);
    applyFilters();
});
});
    



    function updateDashboardStats() {
        const applications =
    JSON.parse(localStorage.getItem("applications")) || [];

    const recentBody =
    document.getElementById("recentApplicationsBody");

    if (recentBody) {
        recentBody.innerHTML = "";

    // applications.slice(-5).reverse().forEach(
    // app => {

    [...applications].reverse().forEach(
    app => {
    
            const row =
    document.createElement("tr");

            row.innerHTML = `
                <td>${app.company || ""}</td>
                <td>${app.role || ""}</td>
                <td>${app.status || ""}</td>
            `;

            recentBody.appendChild(row);
        });
    
    document.getElementById("analyticsTotal")
    .textContent = applications.length;

    document.getElementById("analyticsSelected")
    .textContent =
        applications.filter(app =>
    app.status?.trim().toLowerCase() ===
    "selected").length;

    document.getElementById("analyticsApplied")
    .textContent =
            applications.filter(app => 
    app.status?.trim().toLowerCase() ===
    "applied").length;

    document.getElementById("analyticsRejected")
    .textContent =
            applications.filter(app =>
    app.status?.trim().toLowerCase() ===
    "rejected").length;

    document.getElementById("analyticsInterview")
    .textContent =
            applications.filter(app =>
    app.status?.trim().toLowerCase() ===
    "interview").length;

    document.getElementById("analyticsPending")
    .textContent =
            applications.filter(app =>
    app.status?.trim().toLowerCase() ===
    "pending").length;
    }

    document.getElementById("totalApplications")
    .textContent = applications.length;

        const pending =
    applications.filter(app =>
            (app.status || "").toLowerCase()
    === "pending"
            ).length;

        const applied = applications.filter(app =>
            (app.status || "").trim().toLowerCase()
    === "applied"
            ).length;

        const selected =
    applications.filter(app =>
            (app.status || "").toLowerCase()
    === "selected"
        ).length;

        const interview = 
    applications.filter(app =>
            (app.status || "").toLowerCase()
    === "interview"
    ).length;

        const rejected =
    applications.filter(app =>
            (app.status || "").toLowerCase()
    === "rejected"
    ).length;

    const highPriority =
    applications.filter(app =>
        (app.priority || "").trim().toLowerCase()
    === "high"
    ).length;

    const mediumPriority =
    applications.filter(app =>
        (app.priority || "").trim().toLowerCase()
    === "medium"
    ).length;

    const lowPriority =
    applications.filter(app =>
        (app.priority || "").trim().toLowerCase()
    === "low"
    ).length;

    document.getElementById("pendingApplications")
    .textContent = pending;

    const appliedApplicationsElement =
    document.getElementById("appliedApplications");

    if (appliedApplicationsElement) {

    appliedApplicationsElement.textContent =
    applied;
    }

    document.getElementById("selectedApplications")
    .textContent = selected;

    document.getElementById("interviewApplications")
    .textContent = interview;

    document.getElementById("rejectedApplications")
    .textContent = rejected;


     document.getElementById("highPriorityCount").
    textContent = highPriority;

    document.getElementById("mediumPriorityCount").
    textContent = mediumPriority;

    document.getElementById("lowPriorityCount").
    textContent = lowPriority;
    
    document.getElementById("totalCount")
    .textContent = applications.length;
    document.getElementById("SelectedCount")
    .textContent = selected;
    document.getElementById("interviewCount")
    .textContent = interview;
    document.getElementById("rejectedCount")
    .textContent = rejected;
    document.getElementById("AppliedCount")
    .textContent = applied;
    document.getElementById("PendingCount")
    .textContent = pending;
    }

    updateDashboardStats();

document.addEventListener("DOMContentLoaded",
     function () {
    const statusFilter =
document.getElementById("statusFilter");

    if (!statusFilter) return;

    function filterApplications() {
        const filterValue =
statusFilter.value.toLowerCase();
        const cards =
document.querySelectorAll("#applicationList .application-card");

        cards.forEach(function (card) {
            const statusText =
card.textContent.toLowerCase();

            if (filterValue === "all" ||
statusText.includes("status: " +
filterValue)) {
                card.style.display = "";
            } else {
                card.style.display =
"none";
            }
        });
    }

statusFilter.addEventListener("change",
filterApplications);
});

document.getElementById("sortApplications")
.addEventListener("change", function()
{
    const sortValue = this.value;
    const applicationList =
document.getElementById("applicationList");

    const cards =
Array.from(applicationList.querySelectorAll
(".application-card"));

    if (sortValue === "az") {
        cards.sort((a,b) => {
            const nameA =
a.textContent.toLowerCase();
            const nameB =
b.textContent.toLowerCase();
            
return nameA.localeCompare(nameB);
        });
    }

    if (sortValue === "za") {
        cards.sort((a,b) => {
            const nameA =
a.textContent.toLowerCase();
            const nameB =
b.textContent.toLowerCase();
            
return nameB.localeCompare(nameA);
        });
    }

    if (sortValue === "latest") {
        cards.reverse();
    }

    if (sortValue === "high") {
        const priorityRank = (card) => {
            const text =
    card.textContent.toLowerCase();

            if (text.includes("priority: high"))
            return 3;
            if (text.includes("priority: medium"))
            return 2;
            if (text.includes("priority: low"))
            return 1;

            return 0;
        };

        cards.sort((a, b) => priorityRank(b)
    - priorityRank(a));
    }
    cards.forEach(card => 
applicationList.appendChild(card));
});

document.getElementById("exportBtn").addEventListener
("click", function() {

    const headers = ["Company", "Role", "Status", "Deadline", "Priority", "Notes"];

    const rows = applications.map(app => 
[
        app.company,
        app.role,
        app.status,
        app.deadline,
        app.priority,
        app.notes
]);

    const csvContent = [headers, ...rows]
        .map(row => row.map(value =>
            `"${String(value ||
"").replace(/"/g, '""')}"`
            ).join(","))
            .join("\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const link =
document.createElement("a");
    link.href =
URL.createObjectURL(blob);
    link.download =
"CampusConnect_Applications.csv";
    link.click();

    URL.revokeObjectURL(link.href);

});

document.getElementById("importFile").
addEventListener("change", function(event) {

    const file = event.target.files[0];
    if (!File) return;

    const reader = new FileReader();

    reader.onload = function(e) {

        const text = e.target.result;
        const lines = text.split(/\r?\n/);

        const imported = lines.slice(1)
            .filter(line => line.trim() !== "")

            .map(line => {
                const values =
line.match(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)

                    .map(value =>
value.replace(/,$/, "").replace(/^"|"$/g,"").replace(/""/g, '"'));

                return {
                    company: values[0] ||
"",
                    role: values[1] ||
"",
                    status: values[2] ||
"Applied",
                    deadline: values[3] ||
"",
                    priority: values[4] ||
"Medium",
                    notes: values[5] ||
""
                };
            });

        applications.push(...imported);

localStorage.setItem("applications",
JSON.stringify(applications));

        alert("Applications imported successfully!");

        location.reload();
    };

    reader.readAsText(file);
});
