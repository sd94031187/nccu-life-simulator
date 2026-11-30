"use client";

import React, { useState } from "react";
import { BookOpen, Brain, Coins, Flame, Heart, RefreshCw, Users } from "lucide-react";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { StatBar } from "@/components/StatBar";
import { NCCU_ALUMNI_AVATARS } from "@/data/nccuAlumni";
import {
  getConfessChance,
  getEncounterChance,
  LOVE_CREDIT_AFFECTION_THRESHOLD,
} from "@/data/nccuLove";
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

      {/* 💕 政大戀愛學分專屬狀態卡 */}
      <div className="paper-card rounded-2xl p-4">
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="flex items-center gap-1.5 font-serif text-sm font-black text-nccu-navy">
            <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
            政大戀愛學分
          </h3>
          {profile.love?.creditsEarned ? (
            <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
              ✅ 已修滿學分
            </span>
          ) : profile.love?.status === "dating" ? (
            <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
              💕 穩定交往中
            </span>
          ) : profile.love?.status === "crush" ? (
            <span className="rounded-full bg-pink-100 px-2 py-0.5 text-[10px] font-bold text-pink-700">
              💘 曖昧升溫中
            </span>
          ) : profile.love?.status === "broken" ? (
            <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-700">
              💔 魔咒療傷中
            </span>
          ) : (
            <span className="rounded-full bg-nccu-navy/10 px-2 py-0.5 text-[10px] font-bold text-nccu-navy">
              單身修煉中
            </span>
          )}
        </div>

        {profile.love?.partner && profile.love.status !== "broken" ? (
          <div className="space-y-2">
            <div className="rounded-xl border border-rose-200/80 bg-rose-50/70 px-3 py-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-nccu-navy">
                  {profile.love.partner.emoji} {profile.love.partner.name}
                </span>
                <span className="text-[10px] font-bold text-rose-700">
                  {profile.love.partner.department}
                </span>
              </div>
              <p className="mt-0.5 text-[10px] text-nccu-ink-muted">
                {profile.love.partner.traitTag}
              </p>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <span className="font-bold text-nccu-navy">戀愛親密度</span>
                <span className="font-mono font-bold text-rose-600">
                  {profile.love.affection} / 100
                </span>
              </div>
              <div className="relative h-2 w-full overflow-hidden rounded-full bg-rose-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-pink-500 to-rose-600 transition-all duration-300"
                  style={{ width: `${Math.min(100, profile.love.affection)}%` }}
                />
              </div>
              <p className="mt-1 text-[10px] text-nccu-ink-muted">
                {profile.love.creditsEarned
                  ? "🎉 已達標！保持穩定交往畢業可解鎖「神仙眷侶」結局（親密度≥75 可破指南宮魔咒！）"
                  : profile.love.status === "dating"
                    ? `再提升 ${Math.max(0, LOVE_CREDIT_AFFECTION_THRESHOLD - profile.love.affection)} 點親密度即修滿戀愛學分！`
                    : `目前河堤告白成功率約 ${Math.round(
                        getConfessChance(profile.love.affection, stats.social) * 100
                      )}%（可於右側發動告白）`}
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-rose-200 bg-rose-50/40 px-3 py-2.5 text-[11px] leading-relaxed text-nccu-ink-muted">
            {profile.love?.status === "broken" ? (
              <>
                才剛歷經指南宮分手魔咒洗禮……整理心情後仍可到右側重新「修戀愛學分」展開新戀情！
              </>
            ) : (
              <>
                條件：先透過右側「💕 修戀愛學分」邂逅心儀對象並告白脫單，將親密度衝至{" "}
                <strong className="text-rose-700">70 以上</strong>即修滿！
                <br />
                目前社交邂逅成功率：
                <strong className="font-mono text-rose-700">
                  {Math.round(getEncounterChance(stats.social) * 100)}%
                </strong>
              </>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
