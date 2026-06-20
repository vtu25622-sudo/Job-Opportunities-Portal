let jobs = [];

async function fetchJobs(){

try{

showSkeleton();

const response =
await fetch("data/jobs.json");

jobs =
await response.json();

initializeFilters();

displayJobs(jobs);

}
catch(error){

document.getElementById(
"jobContainer"
).innerHTML =
"<h2>Error Loading Jobs</h2>";

}

}