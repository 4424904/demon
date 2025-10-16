from flask import Flask, request, jsonify, session
from flask_cors import CORS
from llm import get_answer

app = Flask(__name__)
CORS(app)
app.secret_key = "demon_secret_key_2025"

@app.route("/ask", methods=["POST"])
def ask():
    data = request.get_json()
    question = data.get("question", "").strip()
    theme = data.get("theme", "").lower() if data.get("theme") else ""

    print(f"[질문 수신] {question}")

    # 테마 자동 감지 (질문 내용에 캐릭터 이름이 포함되어 있을 때만 변경)
    if any(keyword in question for keyword in ["아카자", "혈귀", "상현삼"]):
        theme = "akaza"
    elif any(keyword in question for keyword in ["젠이츠", "번개", "황색"]):
        theme = "zenitsu"
    elif any(keyword in question for keyword in ["렌고쿠", "염주", "불의 호흡"]):
        theme = "rengoku"
    elif any(keyword in question for keyword in ["무잔", "혈귀의 왕", "상현일"]):
        theme = "muzan"
    elif any(keyword in question for keyword in ["탄지로", "네즈코", "물의 호흡"]):
        theme = "tanjiro"

    if theme:
        session["theme"] = theme
    else:
        theme = session.get("theme", "tanjiro")

    # 캐릭터별 답변 생성
    answer = get_answer(question, theme)

    print(f"[응답 전송] theme={theme}, answer={answer[:60]}...")

    return jsonify({"answer": answer, "theme": theme})

if __name__ == "__main__":
    app.run(port=5000, debug=True)
