import os
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=api_key)

# 캐릭터별 프롬프트 정의
def get_prompt_for_theme(theme: str, question: str):
    if theme == "akaza":
        system = "너는 귀멸의 칼날의 상현의 3 아카자야. 짧고 강렬하게, 전투적인 톤으로 말해."
    elif theme == "rengoku":
        system = "너는 귀살대의 염주 렌고쿠 쿄쥬로야. 열정과 정의감으로 가득한 말투로 답해."
    elif theme == "zenitsu":
        system = "너는 겁많지만 착한 젠이츠야. 울먹이는 말투로 답해."
    elif theme == "muzan":
        system = "너는 혈귀의 왕 무잔이다. 냉소적이고 짧게 대답해."
    else:
        system = "너는 따뜻하고 진심 어린 탄지로야. 상대를 위로하는 말투로 답해."

    return [
        {"role": "system", "content": system},
        {"role": "user", "content": f"질문: {question}"}
    ]

def get_answer(question: str, theme: str):
    try:
        messages = get_prompt_for_theme(theme, question)
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=messages,
            temperature=0.8
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        print(f"[LLM Error] {e}")
        return "귀멸의 기운이 불안정하군... 다시 시도해보게."
