from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.orm import DeclarativeBase

# 先初始化配置
class Base(DeclarativeBase):
  pass

db = SQLAlchemy(model_class=Base)

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(32), unique=True, nullable=False)
    password = db.Column(db.String(128), nullable=False)

