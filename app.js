alert('hy')

var emailInp = document.getElementById('email')
var passInp = document.getElementById('pass')
var emailPara = document.getElementById('emailPara')
var passPara = document.getElementById('passPara')

email = 'admin@gmail.com'
password = 'admin123'

function getValue(){
    if (emailInp.value == email && passInp.value == password){
        alert('login successfully')
         window.location.href = 'home.html'
    }else{
        emailPara.innerText = 'invalid'
        passPara.innerText = 'invalid'
        emailInp.setAttribute('class', 'error')
        passPara.setAttribute('class', 'text-danger ')
        alert('invalid credentials')
    }

    if (passInp.value.length > 8){
        
    }else{
        passPara.innerText = 'password must be 8 digits'
        
    }

    if (emailInp.value == ''){
        emailPara.innerText = "enter email"

    }else{

    }
    if (passInp.value == ''){
        passPara.innerText = 'enter password'
    }else{
        
    }
}


var para = document.getElementById('para')
var btn = document.getElementById('btn')

var flag = false

function hmav(){
    if (!flag){
        para.innerText = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam eius ex sapiente expedita, veritatis a rerum deserunt, cupiditate explicabo odio, necessitatibus magni? Magni, quidem? Placeat maiores nesciunt repellendus quod ratione!';
        btn.innerText = 'see less'
        flag = true
    }else{
        para.innerText = 'Lorem ipsum dolor sit amet consectetur adipisicing elit..';
        btn.innerText = 'see more'
        flag = false
    }
}