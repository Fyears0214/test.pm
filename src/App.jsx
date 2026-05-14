import { useRef, useState } from "react";

const userVoiceText = "我想去一个安静、停车方便的餐厅";

const aiResult = {
  intent: "餐厅推荐",
  preferences: ["安静", "停车方便", "距离近"],
};

const recommendation = {
  name: "湖畔轻食餐厅",
  distance: "3.2 km",
  duration: "12 分钟",
  reason: "环境安静，附近有停车场，适合简单用餐",
};

export default function App() {
  const [status, setStatus] = useState("等待唤醒");
  const [voiceText, setVoiceText] = useState("");
  const [understanding, setUnderstanding] = useState(null);
  const [place, setPlace] = useState(null);
  const timers = useRef([]);

  function clearTimers() {
    timers.current.forEach((timer) => clearTimeout(timer));
    timers.current = [];
  }

  function startVoice() {
    clearTimers();
    setStatus("正在识别语音...");
    setVoiceText("");
    setUnderstanding(null);
    setPlace(null);

    const voiceTimer = setTimeout(() => {
      setVoiceText(userVoiceText);
    }, 1000);

    const resultTimer = setTimeout(() => {
      setUnderstanding(aiResult);
      setPlace(recommendation);
      setStatus("已完成推荐");
    }, 2000);

    timers.current = [voiceTimer, resultTimer];
  }

  function resetDemo() {
    clearTimers();
    setStatus("等待唤醒");
    setVoiceText("");
    setUnderstanding(null);
    setPlace(null);
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-slate-100">
      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-3xl items-center justify-center">
        <section className="w-full max-w-xl rounded-3xl border border-cyan-400/20 bg-slate-900/90 p-6 shadow-2xl shadow-cyan-950/40 sm:p-8">
          <div className="mb-8 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Mini Demo
            </p>
            <h1 className="text-3xl font-bold text-white sm:text-4xl">
              AI 车载语音助手
            </h1>
            <div className="mx-auto mt-5 inline-flex items-center gap-3 rounded-full border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-slate-300">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,0.9)]" />
              {status}
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={startVoice}
              className="flex-1 rounded-2xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-500/25"
            >
              开始语音
            </button>
            <button
              onClick={resetDemo}
              className="flex-1 rounded-2xl border border-slate-700 px-5 py-3 font-semibold text-slate-200 transition hover:border-cyan-300 hover:bg-slate-800"
            >
              重置
            </button>
          </div>

          <div className="mt-8 space-y-4">
            {voiceText && (
              <div className="rounded-2xl bg-slate-950 p-4">
                <p className="mb-2 text-sm text-slate-400">用户语音</p>
                <p className="text-lg text-white">“{voiceText}”</p>
              </div>
            )}

            {understanding && (
              <div className="rounded-2xl bg-slate-950 p-4">
                <p className="mb-3 text-sm text-slate-400">AI 理解结果</p>
                <div className="space-y-2 text-slate-100">
                  <p>
                    <span className="text-slate-400">意图：</span>
                    {understanding.intent}
                  </p>
                  <p>
                    <span className="text-slate-400">偏好：</span>
                    {understanding.preferences.join("、")}
                  </p>
                </div>
              </div>
            )}

            {place && (
              <div className="rounded-2xl border border-cyan-400/30 bg-cyan-400/10 p-4">
                <p className="mb-3 text-sm text-cyan-200">推荐结果</p>
                <h2 className="text-2xl font-bold text-white">{place.name}</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <p className="rounded-xl bg-slate-950/70 p-3">
                    <span className="block text-sm text-slate-400">距离</span>
                    {place.distance}
                  </p>
                  <p className="rounded-xl bg-slate-950/70 p-3">
                    <span className="block text-sm text-slate-400">
                      预计车程
                    </span>
                    {place.duration}
                  </p>
                </div>
                <p className="mt-4 text-slate-200">
                  <span className="text-slate-400">推荐理由：</span>
                  {place.reason}
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
