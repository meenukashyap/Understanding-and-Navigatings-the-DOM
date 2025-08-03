const changetext=document.getElementById('change')
changetext.textContent="Welcome to the DOM World!"

const para=document.getElementsByTagName('p')
for(let i=0;i<para.length;i++)
{
para[i].style.color="red"
}


const divcolor=document.querySelector('.container')
divcolor.style.backgroundColor="yellow"
