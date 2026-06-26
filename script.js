const input=document.getElementById("inp");
const msg=document.getElementById("msg");
const w=document.getElementById("w");
const st=document.getElementById("st");
const list = document.getElementById("list");

input.addEventListener("input", () => {
    let v=input.value.length;
    w.textContent="No of characters :"+v;
})


let m=[];

function show()
{
    list.innerHTML = "";
    for(let i=0;i<m.length;i++)
    {
        const li = document.createElement("li");
        li.innerText = m[i];
        list.appendChild(li);
    }
}

function add()
{
    
    let l=input.value.trim().length;
    const promise =new Promise((resolve,reject)=> {
    if(l>=3)
    {
        resolve();
    }
    else {
        reject();
    }
    });

    promise
    .then(() => {
        st.textContent="Status : Message Added Successfully"
        const message = input.value;
        m.push(input.value);
        input.value = "";
        w.textContent="No of characters : 0"
        show();
        setTimeout(() => {
                const index = m.indexOf(message);
                if (index !== -1) {
                    m.splice(index, 1);
                    show();
                    st.textContent = "Status : Message Expired";
                }

            }, 10000);

        })
    .catch(() =>{
        st.textContent="Status : Message must contain at least 3 characters"
    })

}

function del() 
{
    m=[];
    list.innerHTML = "";
    st.textContent="Status : All Messages Cleared";
}