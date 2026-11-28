import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Rewind,
  FastForward,
} from 'lucide-react';
import type { YearBookmark } from '../types/sanguo';
import { YEAR_CHRONICLES } from '../data/timelineEngine';

export type PlaybackSpeed = 0.5 | 1 | 2;

export interface TimelineScrubberProps {
  year: number;
  isPlaying: boolean;
  speed: PlaybackSpeed;
  bookmarks: YearBookmark[];
  onChangeYear: (year: number) => void;
  onSelectBookmark: (bookmark: YearBookmark) => void;
  onTogglePlay: () => void;
  onChangeSpeed: (speed: PlaybackSpeed) => void;
}

const MIN_YEAR = 180;
const MAX_YEAR = 280;
const DECADE_TICKS = [180, 190, 200, 210, 220, 230, 240, 250, 260, 270, 280];
const SPEEDS: readonly PlaybackSpeed[] = [0.5, 1, 2];

export const TimelineScrubber: React.FC<TimelineScrubberProps> = ({
  year,
  isPlaying,
  speed,
  bookmarks,
  onChangeYear,
  onSelectBookmark,
  onTogglePlay,
  onChangeSpeed,
}) => {
  const [hoverYear, setHoverYear] = useState<number | null>(null);
  const sliderBoxRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const activeChipRef = useRef<HTMLButtonElement | null>(null);

  const bookmarkMap = useMemo(() => {
    const map = new Map<number, YearBookmark>();
    for (const b of bookmarks) {
      map.set(b.year, b);
    }
    return map;
  }, [bookmarks]);

  const nearestBookmarkYear = useMemo(() => {
    let best = bookmarks[0]?.year ?? 180;
    for (const b of bookmarks) {
      if (b.year <= year) best = b.year;
    }
    return best;
  }, [bookmarks, year]);

  useEffect(() => {
    if (activeChipRef.current) {
      activeChipRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [nearestBookmarkYear]);

  const clampYear = (y: number) => Math.max(MIN_YEAR, Math.min(MAX_YEAR, Math.round(y)));

  const handleSliderMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sliderBoxRef.current) return;
    const rect = sliderBoxRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setHoverYear(clampYear(MIN_YEAR + ratio * (MAX_YEAR - MIN_YEAR)));
  };

  const scrollRibbon = (dir: -1 | 1) => {
    if (!ribbonRef.current) return;
    ribbonRef.current.scrollBy({ left: dir * 280, behavior: 'smooth' });
  };

  const progressPct = ((year - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
  const hoverBookmark = hoverYear !== null ? bookmarkMap.get(hoverYear) : undefined;
  const hoverEvents = hoverYear !== null ? YEAR_CHRONICLES[hoverYear] : undefined;

  return (
    <footer
      className="lacquer-panel"
      style={{
        position: 'relative',
        zIndex: 50,
        borderTop: '1px solid var(--border-gold)',
        padding: '6px 14px 7px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        flexShrink: 0,
      }}
    >
      {/* Row 1: Transport Controls + Speed + 180-280 Century Range Slider */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Playback Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
          <button
            type="button"
            onClick={() => onChangeYear(clampYear(year - 5))}
            disabled={year <= MIN_YEAR}
            title="后退5年"
            style={stepBtnStyle(year <= MIN_YEAR)}
          >
            <Rewind size={11} />
            <span>-5年</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeYear(clampYear(year - 1))}
            disabled={year <= MIN_YEAR}
            title="上一年"
            style={stepBtnStyle(year <= MIN_YEAR)}
          >
            <span>-1年</span>
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '4px 12px',
              borderRadius: '4px',
              background: isPlaying
                ? 'linear-gradient(180deg, #c94634 0%, #96291b 100%)'
                : 'linear-gradient(180deg, #b58d46 0%, #7d5c24 100%)',
              border: '1px solid rgba(250, 224, 168, 0.7)',
              color: '#fff8eb',
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: '12px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.45)',
            }}
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            <span>{isPlaying ? '暂停' : '推演'}</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeYear(clampYear(year + 1))}
            disabled={year >= MAX_YEAR}
            title="下一年"
            style={stepBtnStyle(year >= MAX_YEAR)}
          >
            <span>+1年</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeYear(clampYear(year + 5))}
            disabled={year >= MAX_YEAR}
            title="前进5年"
            style={stepBtnStyle(year >= MAX_YEAR)}
          >
            <span>+5年</span>
            <FastForward size={11} />
          </button>

          {/* Speed Selector */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              marginLeft: '4px',
              padding: '1px',
              borderRadius: '4px',
              background: 'rgba(12, 9, 6, 0.78)',
              border: '1px solid var(--border-gold-subtle)',
            }}
          >
            {SPEEDS.map((sp) => {
              const active = speed === sp;
              return (
                <button
                  key={sp}
                  type="button"
                  onClick={() => onChangeSpeed(sp)}
                  style={{
                    padding: '2px 6px',
                    borderRadius: '3px',
                    fontSize: '10.5px',
                    fontWeight: active ? 700 : 500,
                    background: active ? 'rgba(201, 162, 89, 0.28)' : 'transparent',
                    color: active ? 'var(--gold-bright)' : 'var(--text-muted)',
                  }}
                >
                  {sp}x
                </button>
              );
            })}
          </div>
        </div>

        {/* Century Range Slider Track + Markers + Hover Preview */}
        <div
          ref={sliderBoxRef}
          onMouseMove={handleSliderMouseMove}
          onMouseLeave={() => setHoverYear(null)}
          style={{
            position: 'relative',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            paddingTop: '2px',
            paddingBottom: '12px',
          }}
        >
          {/* Floating Hover Year Preview */}
          {hoverYear !== null && (
            <div
              style={{
                position: 'absolute',
                bottom: 'calc(100% + 6px)',
                left: `${((hoverYear - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100}%`,
                transform: 'translateX(-50%)',
                padding: '4px 9px',
                borderRadius: '4px',
                background: 'var(--bg-lacquer-deep)',
                boxShadow: 'var(--shadow-dropdown)',
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
                zIndex: 90,
                fontSize: '11px',
              }}
            >
              <strong style={{ color: 'var(--gold-bright)' }}>公元 {hoverYear} 年</strong>
              {hoverBookmark ? (
                <span style={{ color: '#ffb8a8', marginLeft: '6px', fontWeight: 700 }}>
                  · {hoverBookmark.title}
                </span>
              ) : hoverEvents && hoverEvents.length > 0 ? (
                <span style={{ color: 'var(--text-secondary)', marginLeft: '6px' }}>
                  · {hoverEvents[0].title}
                </span>
              ) : null}
            </div>
          )}

          {/* Track Background + Progress Fill + Event Dots */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '6px',
              borderRadius: '3px',
              background: 'rgba(42, 33, 23, 0.95)',
              border: '1px solid rgba(201, 162, 89, 0.28)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: `${progressPct}%`,
                borderRadius: '3px',
                background: 'linear-gradient(90deg, #9c2f23 0%, #c9a259 100%)',
              }}
            />
            {bookmarks.map((bm) => {
              const pct = ((bm.year - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
              return (
                <span
                  key={`dot-${bm.year}`}
                  style={{
                    position: 'absolute',
                    left: `${pct}%`,
                    top: '50%',
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    background: bm.year <= year ? '#fff2cc' : '#b8944f',
                    transform: 'translate(-50%, -50%)',
                    pointerEvents: 'none',
                  }}
                />
              );
            })}
          </div>

          {/* Range Input */}
          <input
            type="range"
            min={MIN_YEAR}
            max={MAX_YEAR}
            step={1}
            value={year}
            onChange={(e) => onChangeYear(Number(e.target.value))}
            aria-label="历史年份推演滑块"
            className="sanguo-year-slider"
            style={{
              marginTop: '-6px',
            }}
          />

          {/* Decade Labels */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: '-1px',
              display: 'flex',
              justifyContent: 'space-between',
              pointerEvents: 'none',
            }}
          >
            {DECADE_TICKS.map((tick) => (
              <span
                key={tick}
                style={{
                  fontSize: '9.5px',
                  color: Math.abs(year - tick) <= 2 ? 'var(--gold-bright)' : 'var(--text-muted)',
                  fontWeight: Math.abs(year - tick) <= 2 ? 700 : 400,
                }}
              >
                {tick}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Scrollable Ribbon of 20 Historical Scenario Bookmarks (KEY_BOOKMARKS) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
        <span
          className="serif-title"
          style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--gold-primary)',
            flexShrink: 0,
          }}
        >
          历史剧本：
        </span>

        <button
          type="button"
          onClick={() => scrollRibbon(-1)}
          aria-label="向左滚动历史剧本"
          style={{
            width: '20px',
            height: '22px',
            borderRadius: '3px',
            border: '1px solid var(--border-gold-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-secondary)',
            flexShrink: 0,
          }}
        >
          <ChevronLeft size={13} />
        </button>

        <div
          ref={ribbonRef}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            flex: 1,
            padding: '1px 2px',
          }}
        >
          {bookmarks.map((bm) => {
            const isExact = bm.year === year;
            const isEraActive = bm.year === nearestBookmarkYear;
            return (
              <button
                key={bm.year}
                ref={isEraActive ? activeChipRef : null}
                type="button"
                onClick={() => onSelectBookmark(bm)}
                title={`${bm.year}年（${bm.eraName}）：${bm.summary}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '3px 9px',
                  borderRadius: '4px',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  fontSize: '11.5px',
                  fontFamily: 'var(--font-serif)',
                  fontWeight: isExact ? 900 : isEraActive ? 700 : 500,
                  background: isExact
                    ? 'linear-gradient(180deg, rgba(184, 59, 43, 0.85) 0%, rgba(132, 35, 23, 0.9) 100%)'
                    : isEraActive
                      ? 'rgba(201, 162, 89, 0.22)'
                      : 'rgba(30, 24, 18, 0.78)',
                  border: isExact
                    ? '1px solid #f5cf8e'
                    : isEraActive
                      ? '1px solid var(--border-gold-strong)'
                      : '1px solid rgba(201, 162, 89, 0.2)',
                  color: isExact
                    ? '#fff8e8'
                    : isEraActive
                      ? 'var(--gold-bright)'
                      : 'var(--text-secondary)',
                  boxShadow: isExact ? '0 0 10px rgba(184, 59, 43, 0.45)' : 'none',
                  transition: 'all 0.14s ease',
                }}
              >
                <span style={{ color: isExact ? '#ffe5a3' : 'var(--gold-primary)', fontWeight: 700 }}>
                  {bm.year}
                </span>
                <span>{bm.title}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollRibbon(1)}
          aria-label="向右滚动历史剧本"
          style={{
            width: '20px',
            height: '22px',
            borderRadius: '3px',
            border: '1px solid var(--border-gold-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-secondary)',
            flexShrink: 0,
          }}
        >
          <ChevronRight size={13} />
        </button>
      </div>
    </footer>
  );
};

function stepBtnStyle(disabled: boolean): React.CSSProperties {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '2px',
    padding: '3px 7px',
    borderRadius: '4px',
    background: 'rgba(32, 25, 18, 0.85)',
    border: '1px solid var(--border-gold-subtle)',
    color: disabled ? 'var(--text-muted)' : 'var(--text-parchment)',
    fontSize: '11px',
    fontWeight: 600,
    opacity: disabled ? 0.45 : 1,
    cursor: disabled ? 'not-allowed' : 'pointer',
  };
}
