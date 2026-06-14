from flask import Blueprint, request
from flask_jwt_extended import create_access_token
from sqlalchemy import or_
from extensions import db
from models import User
from utils.response import success, fail

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    username = data.get('username', '').strip()
    email = data.get('email', '').strip()
    password = data.get('password', '').strip()

    if not username or not email or not password:
        return fail('用户名、邮箱、密码不能为空')

    if User.query.filter(or_(User.username == username, User.email == email)).first():
        return fail('用户名或邮箱已存在')

    user = User(username=username, email=email)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    return success(user.to_dict(), '注册成功')

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    username = data.get('username', '').strip()
    password = data.get('password', '').strip()

    if not username or not password:
        return fail('用户名和密码不能为空')

    user = User.query.filter_by(username=username).first()
    if not user or not user.check_password(password):
        return fail('用户名或密码错误', 401)

    token = create_access_token(identity=str(user.id))
    return success({
        'token': token,
        'user': user.to_dict()
    }, '登录成功')
