// Reusable Jupyter-style section heading
export default function CellHeading({ index, title }) {
  return (
    <div className="flex items-start gap-0 mb-12 group">
      {/* Left gutter line — like Jupyter cell */}
      <div className="flex flex-col items-center mr-4 pt-1">
        <div className="w-0.5 h-full min-h-[36px] bg-accent/30 group-hover:bg-accent/60 transition-colors duration-300 rounded-full" />
      </div>

      {/* Cell label */}
      <div className="flex flex-col gap-1">
        <span className="text-gray-600 text-xs font-mono tracking-wider">
          In&nbsp;[<span className="text-accent">{index}</span>]:
        </span>
        <h2 className="text-white text-2xl md:text-3xl font-bold font-mono tracking-wide group-hover:text-accent transition-colors duration-300">
          {title}
        </h2>
      </div>
    </div>
  )
}
