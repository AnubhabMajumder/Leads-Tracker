let myLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
const leadsFromLocalStorage = JSON.parse( localStorage.getItem("myLeads") )
const tabBtn = document.getElementById("tab-btn")

if (leadsFromLocalStorage) {
    console.log("leads from local localStorage loaded")
    myLeads = leadsFromLocalStorage
    render(myLeads)
}

tabBtn.addEventListener("click", function(){    
    console.log("current tab inserted")
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs){
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads) )
        render(myLeads)
    })
})

function render(leads) {
    console.log("renderd all leads")
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        listItems += `
            <li>
                <a target='_blank' href='${leads[i]}'>
                    ${leads[i]}
                </a>
                <button class="delete-lead" id="delete-leads-${i}">X</button>
            </li>
        `
    }

    ulEl.innerHTML = listItems
    
    for (let i = 0; i < leads.length; i++)
    {
        let item = document.getElementById("delete-leads-"+i)
        item.addEventListener("click", function(){removeItem(i)})
    }
}

function removeItem(index)
{
    console.log("lead deleted")
    myLeads.splice(index,1)
    localStorage.setItem("myLeads",JSON.stringify(myLeads))
    render(myLeads)
}

deleteBtn.addEventListener("dblclick", function() {
    console.log("All leads deleted")
    localStorage.clear()
    myLeads = []
    render(myLeads)
})

inputBtn.addEventListener("click", function() {
    console.log("New leads inserted")
    myLeads.push(inputEl.value)
    inputEl.value = ""
    localStorage.setItem("myLeads", JSON.stringify(myLeads) )
    render(myLeads)
})