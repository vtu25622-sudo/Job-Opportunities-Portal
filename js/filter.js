function initializeFilters(){

const locations =
[...new Set(
jobs.map(job=>job.location)
)];

const companies =
[...new Set(
jobs.map(job=>job.company)
)];

const locationFilter =
document.getElementById(
"locationFilter"
);

const companyFilter =
document.getElementById(
"companyFilter"
);

locations.forEach(location=>{

locationFilter.innerHTML +=
`<option>${location}</option>`;

});

companies.forEach(company=>{

companyFilter.innerHTML +=
`<option>${company}</option>`;

});

}