export default function CourseProgressSkeleton() {
return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 w-full max-w-sm animate-pulse">
      {/* Заголовок */}
      <div className="flex items-center gap-2 mb-6">
        <div className="h-6 w-6 bg-gray-200 rounded-md" />
        <div className="h-6 w-48 bg-gray-200 rounded-md" />
      </div>

      <div className="space-y-4 mb-6">
        {/* Прогрес модулів */}
        <div>
          <div className="flex justify-between mb-2">
            <div className="h-4 w-36 bg-gray-200 rounded" />
            <div className="h-4 w-12 bg-gray-200 rounded" />
          </div>

          {/* Progress bar */}
          <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
            <div className="bg-gray-200 h-2.5 w-2/5 rounded-full" />
          </div>
        </div>

        {/* Список модулів */}
        <div className="space-y-3">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <div className="h-4 w-5 bg-gray-200 rounded" />
              <div
                className="h-4 bg-gray-200 rounded"
                style={{
                  width: `${90 - item * 12}%`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
