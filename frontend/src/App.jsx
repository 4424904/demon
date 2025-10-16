import { useState, useEffect, useRef } from "react";
import IntroVideo from "./IntroVideo.jsx";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [qnaList, setQnaList] = useState([
    { role: "bot", text: "안녕! 나는 귀멸의 칼날 챗봇이야.\n무엇이든 물어봐!!" },
  ]);
  const [showChat, setShowChat] = useState(false);
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState("default");
  const [transitionStage, setTransitionStage] = useState(null);
  const [transitionType, setTransitionType] = useState(null);
  const [effectClass, setEffectClass] = useState("");
  const [akazaSkillActive, setAkazaSkillActive] = useState(false);
  const [rengokuSkillActive, setRengokuSkillActive] = useState(false);
  const [zenitsuSkillActive, setZenitsuSkillActive] = useState(false);

  const containerRef = useRef(null);

  const getBotName = (theme) => {
    switch (theme) {
      case "akaza": return "아카자";
      case "zenitsu": return "젠이츠";
      case "rengoku": return "렌고쿠 쿄쥬로";
      case "tanjiro": return "카마도 탄지로";
      default: return "탄지로";
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [qnaList, loading]);

  /* 오의 발동 (아카자 / 렌고쿠 / 젠이츠) */
  const triggerAkazaSkill = () => {
    if (theme !== "akaza") return;
    setAkazaSkillActive(true);
    setTimeout(() => setAkazaSkillActive(false), 4500);
  };

  const triggerRengokuSkill = () => {
    if (theme !== "rengoku") return;
    setRengokuSkillActive(true);
    setTimeout(() => setRengokuSkillActive(false), 5000);
  };

  const triggerZenitsuSkill = () => {
    if (theme !== "zenitsu") return;
    setZenitsuSkillActive(true);
    setTimeout(() => setZenitsuSkillActive(false), 4800);
  };

  /* 캐릭터 전환 */
  const playTransition = (type, finalTheme) => {
    setTransitionType(type);

    const firstImage =
      type === "zenitsu"
        ? process.env.PUBLIC_URL + "/ss.png"
        : process.env.PUBLIC_URL + "/qq.jpg";
    const secondImage = process.env.PUBLIC_URL + "/ww.png";

    setTransitionStage({ stage: "stage1", img: firstImage });
    setTimeout(() => setTransitionStage({ stage: "stage2", img: secondImage }), 1000);
    setTimeout(() => setTransitionStage({ stage: "split" }), 2500);

    setTimeout(() => {
      setTransitionStage(null);
      setTheme(finalTheme);

      if (finalTheme === "akaza") {
        setEffectClass("shake akaza-effect");
        setTimeout(() => setEffectClass("akaza-effect"), 800);
        setTimeout(() => setEffectClass(""), 2000);
      }
      if (finalTheme === "zenitsu") setEffectClass("zenitsu-flash");
      if (finalTheme === "rengoku") setEffectClass("rengoku-flames");
    }, 4000);
  };

  /* 질문 전송 */
  const handleAsk = async () => {
    if (!question.trim()) return;

    // 오의 감지
    if (question.includes("아카자 오의")) triggerAkazaSkill();
    if (question.includes("렌고쿠 오의")) triggerRengokuSkill();
    if (question.includes("젠이츠 오의")) triggerZenitsuSkill();

    const newList = [...qnaList, { role: "user", text: question }];
    setQnaList(newList);
    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8090/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, theme }),
      });
      const data = await response.json();

      if (data.theme !== theme) {
        if (data.theme === "akaza") playTransition("akaza", "akaza");
        else if (data.theme === "rengoku") playTransition("rengoku", "rengoku");
        else if (data.theme === "zenitsu") playTransition("zenitsu", "zenitsu");
        else setTheme(data.theme);
      } else {
        setQnaList([...newList, { role: "bot", text: data.answer }]);
      }
    } catch {
      setQnaList([...newList, { role: "bot", text: "서버 연결 실패" }]);
    } finally {
      setLoading(false);
    }
  };

  const handleIntroFinish = () => {
    setTheme("demon");
    setShowChat(true);
  };

  const backgroundStyles = {
    demon: { backgroundImage: `url(${process.env.PUBLIC_URL + "/04.png"})` },
    akaza: { backgroundImage: `url(${process.env.PUBLIC_URL + "/akaza.png"})` },
    rengoku: { backgroundImage: `url(${process.env.PUBLIC_URL + "/rrr.png"})` },
    tanjiro: { backgroundImage: `url(${process.env.PUBLIC_URL + "/tanjiro.png"})` },
    zenitsu: { backgroundImage: `url(${process.env.PUBLIC_URL + "/ddd.png"})` },
  };

  return (
    <div
      className={`chatbot-container ${theme} ${effectClass}`}
      style={{
        backgroundSize: "cover",
        backgroundPosition: "center right",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        transition: "all 0.8s ease",
        ...backgroundStyles[theme],
      }}
    >
      {/* 아카자 오의 */}
      {akazaSkillActive && (
        <div className="akaza-video-overlay">
          <video src="/aka.mp4" autoPlay muted playsInline className="akaza-video" />
        </div>
      )}

      {/* 렌고쿠 오의 */}
      {rengokuSkillActive && (
        <div className="rengoku-video-overlay">
          <video src="/ren.mp4" autoPlay muted playsInline className="rengoku-video" />
        </div>
      )}

      {/* 젠이츠 오의 */}
      {zenitsuSkillActive && (
        <div className="zenitsu-video-overlay">
          <video src="/ze.mp4" autoPlay muted playsInline className="zenitsu-video" />
        </div>
      )}

      {/* 전환 레이어 */}
      {transitionStage && transitionStage.stage !== "split" && (
        <div className="transition-layer fade-in">
          <img src={transitionStage.img} alt="transition" />
        </div>
      )}

      {/* Split 효과 */}
      {transitionStage && transitionStage.stage === "split" && (
        <div className={`split-effect ${transitionType}`}>
          <div
            className="split-left"
            style={{
              background: `url(${process.env.PUBLIC_URL + "/ww.png"}) center/cover no-repeat`,
            }}
          />
          <div
            className="split-right"
            style={{
              background: `url(${process.env.PUBLIC_URL + "/ww.png"}) center/cover no-repeat`,
            }}
          />
        </div>
      )}

      {!showChat && <IntroVideo onFinish={handleIntroFinish} />}

      {showChat && (
        <div className="chat-ui fade-transition">
          <header>
            <h1>귀멸의 칼날 챗봇</h1>
            <p>귀살대의 지혜를 전해드립니다.</p>
          </header>

          <div className="qna-container" ref={containerRef}>
            {qnaList.map((msg, i) => (
              <div key={i} className={`qna-card ${msg.role}`}>
                <div className="qna-header">
                  <span className="qna-role">
                    {msg.role === "user" ? "사용자" : getBotName(theme)}
                  </span>
                </div>
                <div className="qna-body">
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="qna-card bot typing">
                <span>답변 생성 중...</span>
              </div>
            )}
          </div>

          <div className="input-area">
            <textarea
              rows={2}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleAsk();
                }
              }}
              placeholder="예: 아카자 오의! / 렌고쿠 오의! / 젠이츠 오의!"
            ></textarea>
            <button onClick={handleAsk}>전송</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
