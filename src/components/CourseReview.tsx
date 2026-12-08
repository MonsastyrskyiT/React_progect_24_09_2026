import { useState } from 'react';
import clsx from 'clsx';

const ratings = [1, 2, 3, 4, 5];

export default function CourseReview() {
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <div role={isSubmitted ? 'status' : undefined}>
      {isSubmitted ? (
        <p className="whitespace-pre-wrap break-words rounded-lg bg-green-100 p-4 text-green-950">
          Дякуємо за відгук! Ваша оцінка: {rating}. Ваш коментар: {reviewText}
        </p>
      ) : (
        <form
          className="max-w-xl space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            setIsSubmitted(true);
          }}
        >
          <fieldset>
            <legend className="mb-2 font-semibold">Оцінка курсу</legend>
            <div className="flex flex-wrap gap-2">
              {ratings.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={rating === value}
                  className={clsx(
                    'min-w-10 rounded-md border px-3 py-2 font-semibold',
                    rating === value
                      ? 'border-blue-700 bg-blue-700 text-white'
                      : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100',
                  )}
                  onClick={() => setRating(value)}
                >
                  {value}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="block space-y-1">
            <span className="block font-semibold">Ваш коментар</span>
            <textarea
              className="block w-full rounded-md border border-slate-400 p-2"
              rows={4}
              value={reviewText}
              onChange={(event) => setReviewText(event.target.value)}
            />
          </label>

          <button type="submit" className="rounded-md bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800">
            Відправити відгук
          </button>
        </form>
      )}
    </div>
  );
}
