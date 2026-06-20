const searchInput =
document.getElementById(
"searchInput"
);

const locationFilter =
document.getElementById(
"locationFilter"
);

const companyFilter =
document.getElementById(
"companyFilter"
);

function showSkeleton(){

let html = "";

for(let i=0;i<4;i++){

html +=
'<div class="skeleton"></div>';

}

document.getElementById(
"jobContainer"
).innerHTML = html;

}

function displayJobs(data,page=1){

const start =
(page-1)*jobsPerPage;

const end =
start + jobsPerPage;

const paginated =
data.slice(start,end);

let html="";

paginated.forEach(job=>{

html += `

<div class="job-card">

<h3>${job.title}</h3>

<p>
<strong>Company:</strong>
${job.company}
</p>

<p>
<strong>Location:</strong>
${job.location}
</p>

<p>
<strong>Salary:</strong>
${job.salary}
</p>

<button class="apply-btn">
Apply Now
</button>

</div>

`;

});

document.getElementById(
"jobContainer"
).innerHTML = html;

setupPagination(data);

}

function applyFilters(){

const keyword =
searchInput.value.toLowerCase();

const location =
locationFilter.value;

const company =
companyFilter.value;

const filtered =
jobs.filter(job=>{

return (

job.title
.toLowerCase()
.includes(keyword)

&&

(location==="All" ||
job.location===location)

&&

(company==="All" ||
job.company===company)

);

});

displayJobs(filtered);

}

searchInput.addEventListener(
"input",
applyFilters
);

locationFilter.addEventListener(
"change",
applyFilters
);

companyFilter.addEventListener(
"change",
applyFilters
);

fetchJobs();