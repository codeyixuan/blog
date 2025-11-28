import hashlib
from flask import Flask, render_template, request
from models.Login import User, db

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///project.db"

db.init_app(app)

# 在应用上下文中初始化数据库表
with app.app_context():
    db.create_all()

def hash_pwd(pwd):
    return hashlib.md5(pwd.encode()).hexdigest()

@app.route('/', methods=['GET', 'POST'])
def index():
    if request.method == 'POST':
        action = request.form.get('action')

        # 注册流程
        if action == 'register':
            username = request.form.get('name')
            password = hash_pwd(request.form.get('passwd'))

            # 查是否存在
            if User.query.filter_by(username=username).first():
                return render_template('index.html', msg='用户名已存在')

            # 创建用户
            user = User(username=username, password=password)
            db.session.add(user)
            db.session.commit()

            return render_template('index.html', msg='注册成功')

        # 登录流程
        elif action == 'login':
            username = request.form.get('name')
            password = hash_pwd(request.form.get('passwd'))

            # 查用户
            user = User.query.filter_by(username=username).first()
            if not user or user.password != password:
                return render_template('index.html', msg='密码错误')

            return render_template('index.html', msg='登录成功')

    return render_template('index.html')

app.run(debug=True, use_reloader=False)
