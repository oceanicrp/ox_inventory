import React, { useMemo } from 'react';

// Semantic colours from theme/tokens.css
const getColor = (percent: number, durability?: boolean) => {
  if (durability) {
    if (percent > 50) return 'var(--color-success)';
    if (percent > 20) return 'var(--color-warning)';
    return 'var(--color-error)';
  }

  if (percent >= 90) return 'var(--color-error)';
  if (percent >= 75) return 'var(--color-warning)';
  return 'var(--color-accent)';
};

const WeightBar: React.FC<{ percent: number; durability?: boolean }> = ({ percent, durability }) => {
  const color = useMemo(() => getColor(percent, durability), [durability, percent]);

  return (
    <div className={durability ? 'durability-bar' : 'weight-bar'}>
      <div
        style={{
          visibility: percent > 0 ? 'visible' : 'hidden',
          height: '100%',
          width: `${Math.min(percent, 100)}%`,
          backgroundColor: color,
          transition: 'background-color 150ms ease, width 200ms ease',
        }}
      ></div>
    </div>
  );
};
export default WeightBar;
