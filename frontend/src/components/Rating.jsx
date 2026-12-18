import React from 'react';
import { Star } from 'lucide-react';

const Rating = ({ value = 0, numReviews, size = 'sm', showScore = true }) => {
  const iconSize = size === 'lg' ? 'w-5 h-5' : size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  const textSize = size === 'lg' ? 'text-sm' : 'text-xs';

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center text-amber-400">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${iconSize} ${
              value >= star
                ? 'fill-amber-400 text-amber-400'
                : value >= star - 0.5
                ? 'fill-amber-400/50 text-amber-400'
                : 'text-slate-300'
            }`}
          />
        ))}
      </div>
      {showScore && (
        <span className={`font-semibold text-brand-navy ${textSize}`}>
          {Number(value).toFixed(1)}
        </span>
      )}
      {typeof numReviews === 'number' && (
        <span className={`text-brand-grey ${textSize}`}>
          ({numReviews})
        </span>
      )}
    </div>
  );
};

export default Rating;
