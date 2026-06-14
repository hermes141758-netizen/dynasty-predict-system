from flask import Blueprint, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import User, PredictionRecord
from utils.response import success, fail
from extensions import db

user_bp = Blueprint('user', __name__, url_prefix='/api/user')


@user_bp.route('/profile', methods=['GET'])
@jwt_required()
def profile():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user:
        return fail('用户不存在', 404)
    return success(user.to_dict())


@user_bp.route('/history', methods=['GET'])
@jwt_required()
def history():
    user_id = int(get_jwt_identity())
    keyword = (request.args.get('keyword') or '').strip()
    dynasty = (request.args.get('dynasty') or '').strip()

    query = PredictionRecord.query.filter_by(user_id=user_id)

    if keyword:
        query = query.filter(PredictionRecord.text_content.ilike(f'%{keyword}%'))

    if dynasty:
        query = query.filter(PredictionRecord.predict_result == dynasty)

    records = query.order_by(PredictionRecord.created_at.desc()).all()

    return success({
        'list': [record.to_dict() for record in records],
        'filters': {
            'keyword': keyword,
            'dynasty': dynasty,
        },
        'total': len(records),
    })


@user_bp.route('/history/<int:record_id>', methods=['DELETE'])
@jwt_required()
def delete_history(record_id):
    user_id = int(get_jwt_identity())
    record = PredictionRecord.query.filter_by(id=record_id, user_id=user_id).first()

    if not record:
        return fail('记录不存在', 404)

    db.session.delete(record)
    db.session.commit()
    return success(message='删除成功')


@user_bp.route('/stats', methods=['GET'])
@jwt_required()
def stats():
    #获取用户身份 JWT（JSON Web Token）
    user_id = int(get_jwt_identity())
    #查询用户的预测记录
    records = PredictionRecord.query.filter_by(user_id=user_id).all()
    #预测记录总数
    total = len(records)
    #平均置信度
    avg_conf = round(sum(r.confidence for r in records) / total, 4) if total else 0
    #统计每个朝代的预测次数，结果存储在字典中
    dynasty_count = {}
    for r in records:
        dynasty_count[r.predict_result] = dynasty_count.get(r.predict_result, 0) + 1
    #返回结果
    return success({
        'total_predictions': total,
        'avg_confidence': avg_conf,
        'dynasty_distribution': dynasty_count
    })
