"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music, Pause, Play, ScrollText, Volume2, VolumeX, X } from "lucide-react";

/**
 * 國立政治大學官方頻道 (@nccu_tw) 發布之《國立政治大學校歌 (2022年版)》
 */
const NCCU_ANTHEM_VIDEO_ID = "bX2U8S7kdIM";

const NCCU_ANTHEM_LYRICS = [
  "政治是管理眾人之事，我們就是管理眾人之事的人；",
  "管理眾人要身正，要意誠，要有服務的精神，要有豐富的智能。",
  "革新建設為民生，理念貫徹，篤信力行，任勞任怨負責任。",
  "實踐民主法治是我們的使命；維護自由人權是我們的責任。",
  "完成使命，擔負責任，先要我全校員生親愛精誠，",
  "進而使我全國同胞，親愛精誠，親愛精誠。",
];

/**
 * 常駐右下角的《政大校歌》背景音樂播放器
 * 掛載於 page.tsx 最頂層，切換開局抽卡／主畫面／畢業結局時音樂都不會中斷
 */
export function BgmPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(45);
  const [isMuted, setIsMuted] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const sendYTCommand = (func: string, args: unknown[] = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "https://www.youtube.com"
    );
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => {
      sendYTCommand(isMuted ? "mute" : "unMute");
      sendYTCommand("setVolume", [isMuted ? 0 : volume]);
    }, 900);
    return () => clearTimeout(timer);
  }, [isPlaying, volume, isMuted]);

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    if (nextVol > 0 && isMuted) setIsMuted(false);
    sendYTCommand("unMute");
    sendYTCommand("setVolume", [nextVol]);
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    sendYTCommand(nextMuted ? "mute" : "unMute");
    if (!nextMuted) sendYTCommand("setVolume", [volume]);
  };

  const embedUrl = `https://www.youtube.com/embed/${NCCU_ANTHEM_VIDEO_ID}?autoplay=1&loop=1&playlist=${NCCU_ANTHEM_VIDEO_ID}&enablejsapi=1&controls=0&rel=0&playsinline=1`;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {/* 隱藏的官方 YouTube 音訊背景播放器（點擊播放後才掛載，符合瀏覽器互動播放規範） */}
      {isPlaying && (
        <iframe
          ref={iframeRef}
          src={embedUrl}
          title="國立政治大學校歌背景音樂"
          allow="autoplay; encrypted-media"
          className="pointer-events-none fixed -bottom-40 -right-40 h-1 w-1 opacity-0"
        />
      )}

      {/* 政大校歌歌詞小卡片 */}
      <AnimatePresence>
        {showLyrics && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            className="paper-card card-gold-frame w-80 max-w-[calc(100vw-2rem)] rounded-2xl p-4 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between border-b border-nccu-navy/10 pb-2">
              <div className="flex items-center gap-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/nccu-crest.png"
                  alt="政大校徽"
                  className="h-4 w-4 object-contain"
                />
                <span className="font-serif text-xs font-black text-nccu-navy">
                  國立政治大學校歌（2022 並行版）
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowLyrics(false)}
                aria-label="關閉歌詞"
                className="rounded-full p-1 text-nccu-ink-muted hover:bg-nccu-navy/10 hover:text-nccu-navy"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="space-y-1.5 font-serif text-xs leading-6 text-nccu-ink">
              {NCCU_ANTHEM_LYRICS.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <p className="mt-2.5 text-[10px] text-nccu-ink-muted">
              音源：國立政治大學官方頻道《國立政治大學校歌 (2022年版)》
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 精緻桌遊風格浮動校歌音樂膠囊 */}
      <div className="paper-card flex items-center gap-2 rounded-full border border-nccu-gold/80 px-3 py-2 shadow-xl">
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white shadow-sm transition ${
            isPlaying
              ? "bg-nccu-burgundy hover:bg-nccu-burgundy-deep"
              : "bg-nccu-navy hover:bg-nccu-burgundy"
          }`}
          title={isPlaying ? "暫停政大校歌" : "播放政大校歌背景音樂"}
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="ml-0.5 h-3.5 w-3.5" />
          )}
        </button>

        <div className="flex flex-col pr-1">
          <div className="flex items-center gap-1 text-xs font-black text-nccu-navy">
            <Music
              className={`h-3 w-3 text-nccu-burgundy ${
                isPlaying && !isMuted ? "animate-bounce" : ""
              }`}
            />
            <span>政大校歌</span>
          </div>
          <span className="text-[10px] text-nccu-ink-muted">
            {isPlaying ? (isMuted ? "已靜音" : "2022 官方版循環中") : "點此播放 BGM"}
          </span>
        </div>

        {/* 播放中顯示音量與靜音控制 */}
        {isPlaying && (
          <div className="flex items-center gap-1.5 border-l border-nccu-navy/15 pl-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "取消靜音" : "靜音"}
              className="text-nccu-navy hover:text-nccu-burgundy"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={isMuted ? 0 : volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label="背景音樂音量"
              className="h-1.5 w-14 cursor-pointer accent-nccu-burgundy"
            />
          </div>
        )}

        {/* 看歌詞按鈕 */}
        <button
          type="button"
          onClick={() => setShowLyrics((v) => !v)}
          title="查看政大校歌歌詞"
          className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-bold transition ${
            showLyrics
              ? "border-nccu-burgundy bg-nccu-burgundy text-white"
              : "border-nccu-navy/15 bg-white/80 text-nccu-navy hover:border-nccu-burgundy hover:text-nccu-burgundy"
          }`}
        >
          <ScrollText className="h-3 w-3" />
          歌詞
        </button>
      </div>
    </div>
  );
}
