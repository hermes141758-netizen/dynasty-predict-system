import os
import fasttext

MODEL_PATH = os.path.join(os.path.dirname(__file__), "fasttext_model.bin")

#定义预测器类，创建实例时自动调用
class FastTextPredictor:
    def __init__(self):
        self.model = None
#用于加载 FastText 模型文件
    def load_model(self):
        if not os.path.exists(MODEL_PATH):
            raise FileNotFoundError(f"模型文件不存在: {MODEL_PATH}")
        self.model = fasttext.load_model(MODEL_PATH)

    def predict_text(self, text: str):
        #检查 text 是否为 None 或空字符串，去除空白后是否为空
        #只要满足其中一个，返回未知结果
        if not text or not text.strip():
            return {
                "label": "未知",
                "confidence": 0.0,
                "probabilities": []
            }
        #清理和预处理文本
        text = text.replace("\n", " ").replace("\r", " ").strip()
        #调用模型的 predict 方法，解包获取预测标签和对应的概率，设置 k=3 获取 top 3 结果
        labels, probs = self.model.predict(text, k=3)
        #存储格式化后的预测结果
        result_list = []
        #遍历预测标签和概率，将标签中的 "__label__" 前缀去掉，并将概率转换为浮点数，存储在 result_list 中
        for label, prob in zip(labels, probs):
            result_list.append({
                "label": label.replace("__label__", ""),
                "score": float(prob)
            })
        #如果 result_list 为空，返回默认的未知结果
        if not result_list:
            return {
                "label": "未知",
                "confidence": 0.0,
                "probabilities": []
            }

        return {
            "label": result_list[0]["label"],
            "confidence": result_list[0]["score"],
            "probabilities": result_list
        }

#创建预测器实例
predictor = FastTextPredictor()
#加载模型文件
predictor.load_model()