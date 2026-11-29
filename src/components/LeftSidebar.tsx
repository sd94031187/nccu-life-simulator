"use client";

import React, { useState } from "react";
import { BookOpen, Brain, Coins, Flame, RefreshCw, Users } from "lucide-react";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { StatBar } from "@/components/StatBar";
import { NCCU_ALUMNI_AVATARS } from "@/data/nccuAlumni";
import { AlumniAvatar, PlayerProfile, PlayerStats } from "@/types/game";

interface LeftSidebarProps {
  profile: PlayerProfile;
  stats: PlayerStats;
  onChangeAvatar: (avatar: AlumniAvatar) => void;
}

export function LeftSidebar({
  profile,
  stats,
  onChangeAvatar,
}: LeftSidebarProps) {
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const moneyPercent = Math.max(0, Math.min(100, (stats.money / 30000) * 100));

  return (
    <aside className="flex flex-col gap-4">
      {/* 角色學生證卡片 */}
      <div className="paper-card card-gold-frame rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between border-b border-nccu-navy/10 pb-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-nccu-navy">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/nccu-crest.png"
              alt="政大校徽"
              className="h-4 w-4 object-contain"
            />
            政大學生證
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowAvatarPicker((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full border border-nccu-navy/15 bg-white/80 px-2 py-0.5 text-[10px] font-bold text-nccu-navy transition hover:border-nccu-burgundy hover:text-nccu-burgundy"
            >
              <RefreshCw className="h-2.5 w-2.5" />
              換校友
            </button>
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm"
              style={{ backgroundColor: profile.college.themeColor }}
            >
              {profile.college.shortName}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3.5">
          <CharacterAvatar
            avatar={profile.avatar}
            college={profile.college}
            stats={stats}
            size="md"
          />
          <div className="min-w-0 flex-1">
            <h2 className="truncate font-serif text-xl font-black text-nccu-navy">
              {profile.name}
            </h2>
            <p className="mt-0.5 text-xs font-bold text-nccu-burgundy">
              {profile.college.name}・{profile.department}
            </p>
            <p className="mt-0.5 text-[11px] text-nccu-ink-muted">
              頭像校友：{profile.avatar.name}
            </p>

            {/* 雙主修 / 輔系 / 海外交換徽章 */}
            <div className="mt-2 flex flex-wrap gap-1">
              {profile.doubleMajor && (
                <span className="rounded-md bg-nccu-burgundy px-2 py-0.5 text-[10px] font-bold text-white">
                  ⚔️ 雙主修：{profile.doubleMajor.department}
                </span>
              )}
              {profile.minor && (
                <span className="rounded-md bg-nccu-navy px-2 py-0.5 text-[10px] font-bold text-white">
                  📘 輔系：{profile.minor.department}
                </span>
              )}
              {profile.hasExchanged && (
                <span className="rounded-md bg-purple-700 px-2 py-0.5 text-[10px] font-bold text-white">
                  ✈️ 海外交換生
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 快速切換 13 位知名政大校友／創校傳奇頭像抽屜 */}
        {showAvatarPicker && (
          <div className="mt-3 rounded-xl border border-nccu-gold/50 bg-white/95 p-2.5">
            <p className="mb-1.5 text-[10px] font-bold text-nccu-navy">
              選擇政大知名校友／傳奇大頭貼（共 {NCCU_ALUMNI_AVATARS.length} 位）：
            </p>
            <div className="grid max-h-44 grid-cols-4 gap-1.5 overflow-y-auto pr-0.5">
              {NCCU_ALUMNI_AVATARS.map((alumni) => {
                const selected = profile.avatar.id === alumni.id;
                return (
                  <button
                    key={alumni.id}
                    type="button"
                    onClick={() => {
                      onChangeAvatar(alumni);
                      setShowAvatarPicker(false);
                    }}
                    className={`flex flex-col items-center rounded-lg border p-1 transition ${
                      selected
                        ? "border-nccu-burgundy bg-nccu-burgundy/10"
                        : "border-transparent hover:border-nccu-navy/25"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={alumni.imagePath}
                      alt={alumni.name}
                      className="h-9 w-9 rounded-md object-cover object-top"
                    />
                    <span className="mt-0.5 w-full truncate text-center text-[10px] font-bold text-nccu-navy">
                      {alumni.name.split("（")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 先天政大特質標籤 */}
        <div className="mt-4 border-t border-nccu-navy/10 pt-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wider text-nccu-navy">
              先天政大特質
            </span>
            <span className="text-[10px] text-nccu-ink-muted">已啟用加成</span>
          </div>
          <div className="space-y-2">
            {profile.traits.map((trait) => (
              <div
                key={trait.id}
                className="rounded-xl border border-nccu-gold/45 bg-white/80 px-2.5 py-2 shadow-sm"
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-nccu-navy">
                    <span>{trait.icon}</span>
                    {trait.name}
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-black ${
                      trait.rarity === "SSR"
                        ? "bg-amber-400/25 text-amber-800"
                        : trait.rarity === "SR"
                          ? "bg-nccu-burgundy/15 text-nccu-burgundy"
                          : "bg-nccu-navy/10 text-nccu-navy"
                    }`}
                  >
                    {trait.rarity}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-nccu-ink-muted">
                  {trait.tagline}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 五大核心生存量表 */}
      <div className="paper-card rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-serif text-sm font-black tracking-wide text-nccu-navy">
            五大核心生存量表
          </h3>
          <span className="text-[10px] font-medium text-nccu-burgundy">
            肝或精神歸零即出局
          </span>
        </div>

        <div className="space-y-2.5">
          {/* 1. 肝指數 */}
          <StatBar
            label="肝指數"
            valueText={`${stats.liver} / 100`}
            percentage={stats.liver}
            icon={<Flame className="h-3.5 w-3.5" />}
            barColorClass="bg-gradient-to-r from-emerald-600 to-teal-500"
            isDanger={stats.liver <= 25}
            isWarning={stats.liver > 25 && stats.liver <= 45}
            warningLabel={stats.liver <= 25 ? "萬芳警戒" : "過勞注意"}
          />

          {/* 2. 精神狀態（純中文） */}
          <StatBar
            label="精神狀態"
            valueText={`${stats.san} / 100`}
            percentage={stats.san}
            icon={<Brain className="h-3.5 w-3.5" />}
            barColorClass="bg-gradient-to-r from-indigo-600 to-sky-500"
            isDanger={stats.san <= 25}
            isWarning={stats.san > 25 && stats.san <= 45}
            warningLabel={stats.san <= 25 ? "理智危急" : "壓力偏高"}
          />

          {/* 3. 學業 GPA */}
          <StatBar
            label="學業 GPA"
            valueText={`${stats.gpa.toFixed(2)} / 4.30`}
            percentage={(stats.gpa / 4.3) * 100}
            icon={<BookOpen className="h-3.5 w-3.5" />}
            barColorClass="bg-gradient-to-r from-nccu-navy to-nccu-navy-soft"
            isWarning={stats.gpa < 2.2}
            warningLabel="二一危機"
          />

          {/* 4. 社交人脈 */}
          <StatBar
            label="社交人脈"
            valueText={`${stats.social} / 100`}
            percentage={stats.social}
            icon={<Users className="h-3.5 w-3.5" />}
            barColorClass="bg-gradient-to-r from-nccu-burgundy to-rose-500"
          />

          {/* 5. 荷包深度 */}
          <StatBar
            label="荷包深度"
            valueText={`NT$ ${stats.money.toLocaleString()}`}
            percentage={moneyPercent}
            icon={<Coins className="h-3.5 w-3.5" />}
            barColorClass="bg-gradient-to-r from-amber-600 to-nccu-gold"
            isDanger={stats.money < 0}
            isWarning={stats.money >= 0 && stats.money < 2000}
            warningLabel={stats.money < 0 ? "透支吃土" : "月底告急"}
            hint="上限標尺 NT$30,000（實際存款可持續累積）"
          />
        </div>
      </div>
    </aside>
  );
}
