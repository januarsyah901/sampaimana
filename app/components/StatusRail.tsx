import { Check } from 'lucide-react';
import { CASE_STAGES, STATUS_LABEL, stageLabel, cx, fmtShort } from '~/lib/format';
import type { CaseStatus, CaseType, Stage } from '~/lib/types';

/**
 * The signature element: stations on a line, like a transit map.
 * Passed stations are solid ink, the current one is a hollow ring with the
 * single red "live" dot (unless the case is decided, then it is a solid check),
 * skipped ones (e.g. civil suits without penyidikan) are dashed, future ones
 * are hollow hairline rings.
 *
 * The small variant only labels the current station.
 */
export function StatusRail({
  status,
  stages,
  caseType = 'HUKUM',
  activeStage,
  size = 'sm',
  className,
  selection,
}: {
  status: CaseStatus;
  stages?: Pick<Stage, 'stageType' | 'startedAt' | 'status' | 'appealType' | 'appealStatus'>[];
  caseType?: CaseType;
  activeStage?: Pick<Stage, 'stageType' | 'appealType' | 'appealStatus'> | null;
  size?: 'sm' | 'lg';
  className?: string;
  selection?: {
    stage: CaseStatus | null;
    onChange: (stage: CaseStatus) => void;
    controls: string;
  };
}) {
  const order = CASE_STAGES[caseType];
  const currentIndex = Math.max(0, order.indexOf(status));
  const currentStage = activeStage ?? stages?.find((s) => s.stageType === status && s.status === 'AKTIF');
  const currentDate = stages?.find((s) => s.stageType === status && s.status === 'AKTIF')?.startedAt;
  const currentLabel = currentStage?.stageType === status ? stageLabel(currentStage) : STATUS_LABEL[status];
  const visited = new Set(stages?.map((s) => s.stageType) ?? order.slice(0, currentIndex + 1));
  const firstStart = (type: CaseStatus) =>
    stages
      ?.filter((s) => s.stageType === type)
      .sort((a, b) => +new Date(a.startedAt) - +new Date(b.startedAt))[0]?.startedAt;
  const done = ['PUTUSAN', 'BENCANA_SELESAI', 'TERKENDALI'].includes(status) || currentStage?.appealStatus === 'DIPUTUS';
  const lg = size === 'lg';
  const dot = lg ? 22 : 12;
  const last = order.length - 1;
  const progress = (currentIndex / last) * 100;

  const marker = (i: number) => {
    const isCurrent = i === currentIndex;
    const isPast = i < currentIndex;
    const skipped = isPast && !visited.has(order[i]);
    return (
      <span
        aria-hidden
        className={cx(
          'relative z-10 grid shrink-0 place-items-center rounded-full',
          lg ? 'border-2' : 'border-[1.5px]',
          isCurrent && !done && 'border-ink bg-raised',
          isCurrent && done && 'border-ink bg-ink',
          isPast && !skipped && 'border-ink bg-ink',
          skipped && 'border-dashed border-line-strong bg-raised',
          !isPast && !isCurrent && 'border-line-strong bg-raised',
        )}
        style={{ width: dot, height: dot }}
      >
        {isCurrent && !done && (
          <span className={cx('animate-pulse-dot rounded-full bg-ember', lg ? 'size-2' : 'size-1')} />
        )}
        {lg && isCurrent && done && <Check className="size-3 text-on-ink" strokeWidth={3} />}
        {lg && isPast && !skipped && <span className="size-1.5 rounded-full bg-on-ink" />}
      </span>
    );
  };

  if (selection) {
    const inset = `${50 / order.length}%`;
    return (
      <div className={cx('overflow-x-auto', className)} role="group" aria-label="Pilih tahap linimasa">
        <div className="relative" style={{ minWidth: order.length * 64 }}>
          <div aria-hidden className="pointer-events-none absolute h-px rounded-full bg-line-strong" style={{ top: 12 + dot / 2, left: inset, right: inset }}>
            <span className="absolute inset-y-0 left-0 rounded-full bg-ink" style={{ width: `${progress}%` }} />
          </div>
          <ol className="grid py-1" style={{ gridTemplateColumns: `repeat(${order.length}, minmax(0, 1fr))` }}>
            {order.map((stage, index) => (
              <li key={stage} className="min-w-0 px-0.5">
                <button
                  type="button"
                  aria-current={index === currentIndex ? 'step' : undefined}
                  aria-pressed={selection.stage === stage}
                  aria-controls={selection.controls}
                  onClick={() => selection.onChange(stage)}
                  className={cx(
                    'relative flex min-h-16 w-full flex-col items-center gap-1.5 rounded-lg px-1 py-2 text-center',
                    'text-[11px] leading-tight text-ink-soft hover:bg-ink/[0.05] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus sm:text-[13px]',
                    selection.stage === stage && 'bg-ink/[0.07] font-semibold text-ink',
                  )}
                >
                  {marker(index)}
                  <span>{STATUS_LABEL[stage]}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    );
  }

  const align = (i: number) => (i === 0 ? 'left-0 text-left' : i === last ? 'right-0 text-right' : '-translate-x-1/2 text-center');
  const posStyle = (i: number) => (i === 0 || i === last ? undefined : { left: `${(i / last) * 100}%` });

  return (
    <div className={cx('w-full', className)} role="img" aria-label={`Tahap saat ini: ${currentLabel} (${currentIndex + 1} dari ${order.length})`}>
      {/* track */}
      <div className="relative" style={{ height: dot, marginInline: dot / 2 }}>
        <span aria-hidden className={cx('absolute inset-x-0 top-1/2 -translate-y-1/2 rounded-full bg-ink/10', lg ? 'h-[3px]' : 'h-[2px]')} />
        <span
          aria-hidden
          className={cx('absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-ink', lg ? 'h-[3px]' : 'h-[2px]')}
          style={{ width: `${progress}%` }}
        />
        {order.map((stage, index) => (
          <span key={stage} aria-hidden className="absolute top-0 -translate-x-1/2" style={{ left: `${(index / last) * 100}%` }}>
            {marker(index)}
          </span>
        ))}
      </div>

      {/* labels */}
      <div className={cx('relative', lg ? 'mt-3 h-10 max-sm:h-5' : 'mt-2 h-4')}>
        {order.map((s, i) => {
          const isCurrent = i === currentIndex;
          const isPast = i < currentIndex;
          const skipped = isPast && !visited.has(s);
          if (!lg && !isCurrent) return null;
          return (
            <span key={s} className={cx('absolute top-0 whitespace-nowrap', align(i), lg && !isCurrent && 'max-sm:hidden')} style={posStyle(i)}>
              <span
                className={cx(
                  'block leading-tight',
                  lg ? 'text-[13px] max-sm:text-xs' : 'text-xs',
                  isCurrent ? 'font-semibold text-ink' : isPast ? 'font-medium text-ink-soft' : 'text-muted',
                  skipped && 'font-normal text-muted line-through decoration-line-strong',
                )}
              >
                {isCurrent ? currentLabel : STATUS_LABEL[s]}
                {!lg && <span className="ml-1.5 font-normal text-muted num">{i + 1}/{order.length}</span>}
              </span>
              {lg && (
                <span className="mt-1 block font-mono text-[11px] text-muted num max-sm:hidden">
                  {skipped ? 'tidak tercatat' : visited.has(s) && i <= currentIndex ? fmtShort(isCurrent ? currentDate ?? firstStart(s) : firstStart(s)) : '—'}
                </span>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}
