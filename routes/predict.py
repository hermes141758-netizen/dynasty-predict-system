from flask import Blueprint, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from model.predictor import predictor
from models import PredictionRecord
from utils.response import success, fail

predict_bp = Blueprint('predict', __name__, url_prefix='/api/predict')

@predict_bp.route('', methods=['POST'])
@jwt_required()
def predict_dynasty():
    #从 JWT 令牌中获取当前认证用户的 ID
    user_id = int(get_jwt_identity())
    #获取请求中的 JSON 数据或空字典
    data = request.get_json() or {}
    #获取键为 'text' 的值并去除文本前后的空白字符，如果不存在则返回空字符串
    text = data.get('text', '').strip()

    if not text:#若文本为空，返回待预测文本
        return fail('请输入待预测文本')
    
    #调用模型预测朝代
    result = predictor.predict_text(text)
    #创建预测记录对象
    record = PredictionRecord(
        text_content=text,
        predict_result=result['label'],
        confidence=result['confidence'],
        user_id=user_id
    )
    #将预测记录添加到数据库会话并提交
    db.session.add(record)
    db.session.commit()
    
    return success({
        'result': result,
        'record_id': record.id
    }, '预测成功')
