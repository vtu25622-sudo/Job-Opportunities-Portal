const jobsPerPage = 4;

function setupPagination(data){

const pagination =
document.getElementById(
"pagination"
);

pagination.innerHTML = "";

const pages =
Math.ceil(
data.length / jobsPerPage
);

for(let i=1;i<=pages;i++){

const btn =
document.createElement("button");

btn.className="page-btn";

btn.innerText=i;

btn.addEventListener(
"click",
()=>{
displayJobs(data,i);
}
);

pagination.appendChild(btn);

}

}