console.log(":)")

const btn = document.getElementById("btn")
const msg = document.getElementById("msg")
const input = document.getElementById("input")

btn.addEventListener("click",function()
{
    msg.textContent = "說了別點>:("
    setTimeout(function(){msg.textContent = ":D"},1000)
});

input.addEventListener("keypress",function(e)
{
    if(e.key === "Enter")
    {
        let a = document.getElementById("input").value
        if(a==='' || isNaN(a))
        {
            msg.textContent = "說了輸入數字>:("
            setTimeout(function(){msg.textContent = ":D"},1000)
        }
        else
        {
            msg.textContent = `數字是${a} :)`
            setTimeout(function(){msg.textContent = ":D"},1000)
        }
        input.value = ''
    }
})