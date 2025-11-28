// 等待页面加载完成,再绑定事件传入用户账号密码
document.addEventListener('DOMContentLoaded', function() {
    // 获取各类元素
    const submitButton = document.getElementById('submit');
    const registerButoon = document.getElementById('register');
    const back = document.getElementById('back');
    const regSubmitButton = document.getElementById('reg_submit');

    // 登录注册监听
    submitButton.addEventListener('click', function() {
        const formData = LoginData();
        fetch('/', {
            method: 'POST',
            body: formData
        })
        .then(response => response.text())
        .then(html => {
            // 用返回的HTML替换整个页面，这样alert消息会执行
            document.open();
            document.write(html);
            document.close();
        })
        .catch(err => console.error('Login error:', err));
    });
    regSubmitButton.addEventListener('click', function(){
        const formData = RegisterData();
        fetch('/', {
            method: 'POST',
            body: formData
        })
        .then(response => response.text())
        .then(html => {
            // 用返回的HTML替换整个页面，这样alert消息会执行
            document.open();
            document.write(html);
            document.close();
        })
        .catch(err => console.error('Register error:', err));
    })

    registerButoon.addEventListener('click', function() {
        document.getElementById('container1').style.display = 'none';
        document.getElementById('container2').style.display = 'block';
    })
    back.addEventListener('click', function(){
        document.getElementById('container2').style.display = 'none';
        document.getElementById('container1').style.display = 'block';
    })



});
function RegisterData(){
    const username = document.getElementById('reg_name').value.trim();
    const passwd = document.getElementById('reg_password').value.trim();
    const fd = new FormData();
    fd.append('action', 'register');
    fd.append('name', username);
    fd.append('passwd', passwd);
    return fd;
}

function LoginData(){
    const username = document.getElementById('name').value.trim();
    const passwd = document.getElementById('password').value.trim();
    const fd = new FormData();
    fd.append('action', 'login');
    fd.append('name', username);
    fd.append('passwd', passwd);
    return fd;
}