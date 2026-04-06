/**
 * app/loading.tsx
 *
 * Loading skeleton global — exibido pelo Next.js durante navegação entre rotas.
 */

export default function Loading() {
  return (
    <div className="animate-pulse space-y-6">

      {/* Header skeleton */}
      <div className="flex items-end justify-between mb-10 border-b border-[#1e1e1e] pb-8">
        <div className="space-y-2">
          <div className="h-3 w-40 bg-[#1e1e1e] rounded-sm" />
          <div className="h-10 w-32 bg-[#1e1e1e] rounded-sm" />
          <div className="h-3 w-24 bg-[#1e1e1e] rounded-sm" />
        </div>
        <div className="h-10 w-28 bg-[#1e1e1e] rounded-sm" />
      </div>

      {/* Filtro skeleton */}
      <div className="flex gap-3 mb-8">
        <div className="flex-1 h-10 bg-[#1e1e1e] rounded-sm" />
        <div className="w-44 h-10 bg-[#1e1e1e] rounded-sm" />
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-[#111] border border-[#1e1e1e] rounded-sm p-5 space-y-3">
            <div className="flex justify-between">
              <div className="h-3 w-12 bg-[#1e1e1e] rounded-sm" />
              <div className="h-4 w-20 bg-[#1e1e1e] rounded-sm" />
            </div>
            <div className="h-5 w-3/4 bg-[#1e1e1e] rounded-sm" />
            <div className="h-3 w-full bg-[#1e1e1e] rounded-sm" />
            <div className="h-3 w-2/3 bg-[#1e1e1e] rounded-sm" />
            <div className="flex justify-between pt-4 border-t border-[#1a1a1a]">
              <div className="h-6 w-24 bg-[#1e1e1e] rounded-sm" />
              <div className="h-4 w-12 bg-[#1e1e1e] rounded-sm" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
