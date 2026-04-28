let currentTab = "all";

const tabActive = ["bg-blue-500", "border-blue-500", "text-white"];
const tabInactive = ["bg-transparent", "text-slate-700", "border-state-200", "text-black"];

const allContainer = document.getElementById("all-container");
const interviewContainer = document.getElementById("interview-container");
const rejectContainer = document.getElementById("reject-container");
const emptyState = document.getElementById("empty-state");

console.log(allContainer, interviewContainer, rejectContainer);

function switchTab(tab) {
    // console.log(tab);
    const tabs = ["all", "interview", "rejected"];
    currentTab = tab;

    for (const t of tabs) {
        const tabName = document.getElementById("tab-" + t);

        if (t === tab) {
            tabName.classList.remove(...tabInactive);
            tabName.classList.add(...tabActive);
        } else {
            tabName.classList.remove(...tabActive);
            tabName.classList.add(...tabInactive);
        }
    }
// }

    const pages = [allContainer, interviewContainer, rejectContainer];

    for (const section of pages) {
        section.classList.add("hidden");
    }

    emptyState.classList.add("hidden");

    if (tab === "all") {
        allContainer.classList.remove("hidden");

        if (allContainer.children.length < 1) {
            emptyState.classList.remove("hidden");
        }
    } 
    else if (tab === "interview") {
        interviewContainer.classList.remove("hidden");

        if (interviewContainer.children.length < 1) {
            emptyState.classList.remove("hidden");
        }
    } 
    else {
        rejectContainer.classList.remove("hidden");

        if (rejectContainer.children.length < 1) {
            emptyState.classList.remove("hidden");
        }
    }

     updateStat();
}
// stat update here,, you are know
const totalStat = document.getElementById("stat-total");
const interviewStat = document.getElementById("stat-interview");
const rejectStat = document.getElementById("stat-reject");
 const availableStat = document.getElementById("available");

totalStat.innerText = allContainer.children.length;

switchTab(currentTab);

 document.getElementById("jobs-container").addEventListener("click", function (event) {
//   console.log(event.target);
     const clickElement = event.target;
    //  console.log(clickElement);

  const card = clickElement.closest(".card");
   const parent = card.parentNode;
     const status = card.querySelector(".status");

    //  console.log(card);

   if (clickElement.classList.contains("interview")) {
       interviewContainer.appendChild(card);
    //    console.log("interview clicked");
        status.innerText = "Interviewed";
         updateStat();
 }

    if (clickElement.classList.contains("rejected")) {
        //  console.log("reject clicked");
        rejectContainer.appendChild(card);
        status.innerText = "Rejected";
       updateStat();
  }

    if (clickElement.classList.contains("delete")) {
        //  console.log("delete clicked");
         parent.removeChild(card);
         updateStat();
   }
});

 function updateStat() {
    // totalStat.innerText = allContainer.children.length;
    // interviewStat.innerText = interviewContainer.children.length;
    // rejectStat.innerText = rejectContainer.children.length;

    const counts = {
        all: allContainer.children.length,
        interview: interviewContainer.children.length,
        rejected: rejectContainer.children.length,
    };


    totalStat.innerText = counts["all"];
    interviewStat.innerText = counts["interview"];
    // same act but another way just interview.innerText=count.interview;
     rejectStat.innerText = counts["rejected"];
    //availableStat.innerText = counts[currentTab];
    availableStat.innerText = counts[currentTab] + " jobs";

//     // availableStat.innerText = counts.all;

    if (counts[currentTab] < 1) {
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
    }
 }

 updateStat();