import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, LayoutGrid, Rows3, Square, SlidersHorizontal } from 'lucide-react';

const ContextualHeader = ({
  title = '',
  searchTerm = '',
  onSearchChange,
  viewMode = 'grid',
  onViewModeChange,
  placeholder = 'Cerca...',
  backUrl = null
}) => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-[#111111] text-white border-b border-white/10">
      <div className="flex items-center gap-2 px-3 sm:px-4 py-3">
        <button
          type="button"
          onClick={() => (backUrl ? navigate(backUrl) : navigate(-1))}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10"
          aria-label="Tornar arrere"
        >
          <ArrowLeft size={20} />
        </button>

        {title ? <h2 className="font-black uppercase tracking-widest text-sm sm:text-base whitespace-nowrap">{title}</h2> : null}

        <div className="flex-1" />

        <div className="flex items-center gap-2 w-full max-w-2xl">
          <div className="flex items-center gap-2 flex-1 rounded-full bg-white px-4 h-11">
            <Search size={18} className="text-[#FF7300] shrink-0" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-transparent outline-none text-[#111827] placeholder:text-gray-400 font-bold uppercase tracking-wide text-sm"
            />
          </div>

          <div className="hidden md:flex items-center gap-1">
            <button
              type="button"
              onClick={() => onViewModeChange?.('grid')}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${viewMode === 'grid' ? 'bg-[#FF7300] text-black' : 'hover:bg-white/10 text-white/70'}`}
              aria-label="Vista graella"
              title="Graella"
            >
              <LayoutGrid size={18} />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange?.('list')}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${viewMode === 'list' ? 'bg-[#FF7300] text-black' : 'hover:bg-white/10 text-white/70'}`}
              aria-label="Vista llista"
              title="Llista"
            >
              <Rows3 size={18} />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange?.('single')}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${viewMode === 'single' ? 'bg-[#FF7300] text-black' : 'hover:bg-white/10 text-white/70'}`}
              aria-label="Vista individual"
              title="Individual"
            >
              <Square size={16} />
            </button>
            <button
              type="button"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 text-white/70"
              aria-label="Filtres"
              title="Filtres"
            >
              <SlidersHorizontal size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ContextualHeader);
