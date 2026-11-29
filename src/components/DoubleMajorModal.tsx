"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Dices,
  GraduationCap,
  X,
  XCircle,
} from "lucide-react";
import { getCollegesRankedByPassRate } from "@/data/nccuColleges";
import { SecondaryApplicationResult } from "@/hooks/useGameEngine";
import { College, PlayerProfile, PlayerStats } from "@/types/game";

interface DoubleMajorModalProps {
  isOpen: boolean;
  semesterLabel: string;
  profile: PlayerProfile;
  stats: PlayerStats;
  onClose: () => void;
  onApply: (
    mode: "double_major" | "minor",
    targetCollege: College
  ) => SecondaryApplicationResult;
}

export function DoubleMajorModal({
  isOpen,
  semesterLabel,
  profile,
  stats,
  onClose,
  onApply,
}: DoubleMajorModalProps) {
  const defaultMode: "double_major" | "minor" = profile.doubleMajor
    ? "minor"
    : "double_major";
  const [mode, setMode] = useState<"double_major" | "minor">(defaultMode);
  const rankedColleges = useMemo(() => getCollegesRankedByPassRate(mode), [mode]);
  const [selectedCollegeId, setSelectedCollegeId] = useState<string>(
    rankedColleges[0].id
  );
  const [result, setResult] = useState<SecondaryApplicationResult | null>(null);

  if (!isOpen) return null;

  const selectedCollege =
    rankedColleges.find((c) => c.id === selectedCollegeId) ?? rankedColleges[0];

  const handleClose = () => {
    setResult(null);
    onClose();
  };

  const handleSubmit = () => {
    const res = onApply(mode, selectedCollege);
    setResult(res);
  };

  const canSelectDouble = !profile.doubleMajor;
  const canSelectMinor = !profile.minor;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-nccu-navy-deep/65 p-4 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94 }}
          className="paper-card card-gold-frame relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-7"
        >
          <button
            type="button"
            onClick={handleClose}
            aria-label="關閉申請視窗"
            className="absolute right-4 top-4 rounded-full bg-nccu-navy/10 p-1.5 text-nccu-navy transition hover:bg-nccu-burgundy hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-nccu-burgundy/12 px-3 py-1 text-xs font-bold text-nccu-burgundy">
              <GraduationCap className="h-3.5 w-3.5" />
              {semesterLabel}・依據 114 學年度政大教務處雙輔真實統計
            </span>
            <h2 className="mt-2 font-serif text-2xl font-black text-nccu-navy">
              申請跨院雙主修或輔系
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-nccu-ink-muted">
              自選目標學院，系統會依你的目前 GPA（
              <strong className="font-mono text-nccu-burgundy">
                {stats.gpa.toFixed(2)}
              </strong>
              ）檢核門檻，並以<strong>政大 114 學年度實際核准率</strong>放榜，錄取後依各系核准名額抽籤分發！
            </p>
          </div>

          {!result ? (
            <>
              {/* 雙主修 / 輔系切換 */}
              <div className="mb-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={!canSelectDouble}
                  onClick={() => setMode("double_major")}
                  className={`rounded-2xl border p-3 text-left transition ${
                    mode === "double_major"
                      ? "border-nccu-burgundy bg-nccu-burgundy/8 ring-2 ring-nccu-burgundy/25"
                      : "border-nccu-navy/15 bg-white/80 hover:border-nccu-navy/40"
                  } disabled:cursor-not-allowed disabled:opacity-45`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-sm font-black text-nccu-navy">
                      ⚔️ 申請雙主修
                    </span>
                    <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700">
                      必延畢 +2 學期
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-nccu-ink-muted">
                    {canSelectDouble
                      ? "114 學年全校平均通過率 49.2%（法律僅 15.2%！），錄取必延畢但含金量爆表。"
                      : "你已經取得雙主修資格囉！"}
                  </p>
                </button>

                <button
                  type="button"
                  disabled={!canSelectMinor}
                  onClick={() => setMode("minor")}
                  className={`rounded-2xl border p-3 text-left transition ${
                    mode === "minor"
                      ? "border-nccu-navy bg-nccu-navy/8 ring-2 ring-nccu-navy/25"
                      : "border-nccu-navy/15 bg-white/80 hover:border-nccu-navy/40"
                  } disabled:cursor-not-allowed disabled:opacity-45`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-sm font-black text-nccu-navy">
                      📘 申請輔系
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                      不強制延畢
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-nccu-ink-muted">
                    {canSelectMinor
                      ? "114 學年全校平均 51.2%（外語高達 66.2%，資科僅 9.8%！），不強制延畢。"
                      : "你已經取得輔系資格囉！"}
                  </p>
                </button>
              </div>

              {/* 學院難度排名與選擇清單（依 114 學年度真實通過率由低到高） */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-nccu-navy">
                  <span>選擇目標學院（依 114 學年實際通過率由難到易排序）</span>
                  <span className="text-[11px] font-normal text-nccu-ink-muted">
                    錄取後依名額抽科系
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {rankedColleges.map((college, idx) => {
                    const reqGpa =
                      mode === "double_major"
                        ? college.doubleMajorMinGpa
                        : college.minorMinGpa;
                    const chanceVal =
                      mode === "double_major"
                        ? college.doubleMajorChance
                        : college.minorChance;
                    const chancePct = (chanceVal * 100).toFixed(1);
                    const stats114 =
                      mode === "double_major"
                        ? college.doubleMajorStats114
                        : college.minorStats114;
                    const meetsGpa = stats.gpa >= reqGpa;
                    const eligibleDepts = college.departments.filter((d) =>
                      mode === "double_major"
                        ? (d.doubleMajorApproved114 ?? 1) > 0
                        : (d.minorApproved114 ?? 1) > 0
                    );
                    const isSameSingleDept =
                      eligibleDepts.length === 1 &&
                      eligibleDepts[0].name === profile.department;
                    const isSelected = selectedCollege.id === college.id;

                    return (
                      <button
                        key={college.id}
                        type="button"
                        disabled={isSameSingleDept}
                        onClick={() => setSelectedCollegeId(college.id)}
                        className={`rounded-xl border p-3 text-left transition ${
                          isSelected
                            ? "border-nccu-burgundy bg-white ring-2 ring-nccu-burgundy/25 shadow-sm"
                            : "border-nccu-navy/12 bg-white/75 hover:border-nccu-navy/40"
                        } disabled:cursor-not-allowed disabled:opacity-45`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="flex items-center gap-1.5 text-sm font-black text-nccu-navy">
                            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-nccu-navy/10 font-mono text-[10px] font-bold text-nccu-navy">
                              #{idx + 1}
                            </span>
                            {college.name}
                          </span>
                          <span className="rounded-full bg-nccu-burgundy/12 px-2 py-0.5 font-mono text-[11px] font-bold text-nccu-burgundy">
                            通過率 {chancePct}%
                          </span>
                        </div>

                        <div className="mt-1.5 flex items-center justify-between text-[11px]">
                          <span className="font-mono text-nccu-ink-muted">
                            最低 GPA：{reqGpa.toFixed(2)}
                          </span>
                          {isSameSingleDept ? (
                            <span className="font-bold text-nccu-ink-muted">
                              已是本系
                            </span>
                          ) : meetsGpa ? (
                            <span className="font-bold text-emerald-700">
                              ✓ 已達門檻
                            </span>
                          ) : (
                            <span className="font-bold text-rose-600">
                              差 {(reqGpa - stats.gpa).toFixed(2)}
                            </span>
                          )}
                        </div>

                        <div className="mt-1 flex items-center justify-between text-[10px] text-nccu-ink-muted">
                          <span>
                            114 學年：核准 {stats114.approved} / 申請{" "}
                            {stats114.applied} 人
                          </span>
                        </div>

                        <p className="mt-0.5 truncate text-[10px] text-nccu-ink-muted/85">
                          分發池：{eligibleDepts.map((d) => d.name).join("、")}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 已選學院的 114 學年度各系真實通過率原表明細 */}
              <div className="mt-4 rounded-2xl border border-nccu-navy/15 bg-white/85 p-3.5">
                <div className="mb-2 flex items-center justify-between text-xs font-bold text-nccu-navy">
                  <span>
                    📊 {selectedCollege.name}・114 學年度各系實際{mode === "double_major" ? "雙主修" : "輔系"}通過率原表
                  </span>
                  <span className="text-[10px] font-normal text-nccu-ink-muted">
                    依各系申請人數抽籤並套用該系真實通過率
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCollege.departments
                    .filter((d) =>
                      mode === "double_major"
                        ? (d.doubleMajorApplied114 ?? 0) > 0
                        : (d.minorApplied114 ?? 0) > 0
                    )
                    .map((d) => {
                      const app =
                        mode === "double_major"
                          ? (d.doubleMajorApplied114 ?? 0)
                          : (d.minorApplied114 ?? 0);
                      const appr =
                        mode === "double_major"
                          ? (d.doubleMajorApproved114 ?? 0)
                          : (d.minorApproved114 ?? 0);
                      const pct = app > 0 ? ((appr / app) * 100).toFixed(1) : "0.0";
                      const isSelf = d.name === profile.department;
                      return (
                        <span
                          key={d.name}
                          className={`rounded-lg border px-2 py-1 text-[11px] ${
                            isSelf
                              ? "border-nccu-navy/10 bg-nccu-paper/60 text-nccu-ink-muted line-through"
                              : "border-nccu-gold/50 bg-nccu-paper-card text-nccu-navy"
                          }`}
                        >
                          <strong className="font-bold">{d.name}</strong>{" "}
                          <span className="font-mono text-nccu-burgundy">
                            {pct}%
                          </span>{" "}
                          <span className="font-mono text-[10px] text-nccu-ink-muted">
                            ({appr}/{app})
                          </span>
                        </span>
                      );
                    })}
                </div>
              </div>

              {mode === "double_major" && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-900">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    提醒：政大雙主修學分吃重，一旦錄取將
                    <strong>必然延畢（修業期程 +2 學期）</strong>！確定要挑戰嗎？
                  </span>
                </div>
              )}

              <div className="mt-5 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-xl border border-nccu-navy/20 bg-white px-4 py-2.5 text-xs font-bold text-nccu-navy transition hover:bg-nccu-paper"
                >
                  本學期先不申請
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-nccu-burgundy to-nccu-burgundy-deep px-5 py-2.5 text-xs font-bold tracking-wider text-white shadow-md transition hover:-translate-y-0.5"
                >
                  <Dices className="h-4 w-4" />
                  送出申請・抽籤放榜！
                </button>
              </div>
            </>
          ) : (
            /* 放榜結果畫面 */
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`rounded-2xl border p-6 text-center ${
                result.success
                  ? "border-emerald-300 bg-emerald-50/80"
                  : "border-rose-300 bg-rose-50/80"
              }`}
            >
              <div className="mb-3 flex justify-center">
                {result.success ? (
                  <CheckCircle2 className="h-12 w-12 text-emerald-600" />
                ) : (
                  <XCircle className="h-12 w-12 text-rose-600" />
                )}
              </div>
              <h3 className="font-serif text-xl font-black text-nccu-navy">
                {result.success
                  ? `🎊 恭喜錄取！${result.drawnDepartment}`
                  : "可惜沒過門檻或抽籤落榜"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-nccu-ink">
                {result.message}
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-5 rounded-xl bg-nccu-navy px-6 py-2.5 text-xs font-bold tracking-wider text-white shadow-sm transition hover:bg-nccu-burgundy"
              >
                返回本學期規劃
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
