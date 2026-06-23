import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookText, Loader2, Search, UserRoundPlus, MapPinned } from 'lucide-react';
import UniversalCard from '../components/ui/universal-card';
import { supabaseService } from '../core/services/supabaseService';

const PAGE_SIZE = 24;

const extractImage = (post) => {
  const image = post?.image_url || post?.image || post?.coverImage;
  if (Array.isArray(image)) return image[0] || null;
  return image || null;
};

const extractTitle = (post) => {
  if (!post) return 'Publicació';
  if (post.title) return post.title;
  if (post.seo_title) return post.seo_title;
  if (post.name) return post.name;
  const firstLine = String(post.content || post.description || '').split('\n')[0].trim();
  return firstLine.replace(/^[#*\s]+/, '').slice(0, 90) || 'Publicació';
};

const extractExcerpt = (post) => {
  const raw = post?.content || post?.description || post?.excerpt || '';
  return raw;
};

export default function MurPage() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const pageRef = useRef(0);

  const loadPosts = useCallback(async (append = false) => {
    const nextPage = append ? pageRef.current + 1 : 0;
    pageRef.current = nextPage;
    if (append) setLoadingMore(true);
    else setLoading(true);

    try {
      const response = await supabaseService.getPosts('tot', null, nextPage, PAGE_SIZE, false);
      const fetched = Array.isArray(response) ? response : (response?.data || []);

      setPosts(prev => {
        const base = append ? [...prev, ...fetched] : fetched;
        const seen = new Set();
        return base.filter((item) => {
          const id = item?.uuid || item?.id;
          if (!id) return true;
          if (seen.has(id)) return false;
          seen.add(id);
          return true;
        });
      });

      setHasMore(fetched.length === PAGE_SIZE);
      setError(null);
    } catch (err) {
      setError(err?.message || 'Error carregant el mur');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    pageRef.current = 0;
    loadPosts(false);
  }, [loadPosts]);

  const filteredPosts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return posts;
    return posts.filter(post => {
      const haystack = [
        post.title,
        post.seo_title,
        post.content,
        post.description,
        post.author_name,
        post.author,
        post.town_name,
        post.towns?.name
      ].filter(Boolean).join(' ').toLowerCase();
      return haystack.includes(term);
    });
  }, [posts, searchTerm]);

  const handleBack = () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/');
  };

  return (
    <div className="flex flex-col min-h-full bg-[#111111] text-white">
      <header className="sticky top-0 z-30 bg-black border-b border-white/10">
        <div className="h-14 flex items-center justify-between px-3 sm:px-4">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleBack}
              aria-label="Tornar enrere"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 active:bg-white/20 transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              aria-label="Tornar a l'inici"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 active:bg-white/20 transition-colors"
            >
              <BookText size={20} />
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => navigate('/mapa')}
              aria-label="Obrir mapa"
              title="Mapa"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 active:bg-white/20 transition-colors text-white/80 hover:text-white"
            >
              <MapPinned size={20} />
            </button>
            <button
              type="button"
              onClick={() => navigate('/cerca')}
              aria-label="Cerca"
              title="Cerca"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 active:bg-white/20 transition-colors text-white/80 hover:text-white"
            >
              <Search size={20} />
            </button>
            <button
              type="button"
              onClick={() => navigate('/connectar')}
              aria-label="Connectar"
              title="Connectar"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 active:bg-white/20 transition-colors text-white/80 hover:text-white"
            >
              <UserRoundPlus size={20} />
            </button>
          </div>
        </div>

        <div className="border-t border-white/5 bg-[#ff7300] px-3 py-3">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-center gap-3 rounded-full bg-white px-4 h-12 shadow-sm">
              <Search className="text-[#ff7300] shrink-0" size={18} />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="CERCA AL MUR..."
                className="w-full bg-transparent outline-none text-[#111827] placeholder:text-[#6b7280] font-bold uppercase tracking-wide text-sm"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-7xl px-3 sm:px-4 py-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-5">
            <div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0984E3] uppercase leading-none">
                EL MUR
              </h1>
              <p className="text-white/60 mt-1 text-sm sm:text-base">
                Publicacions recents
              </p>
            </div>
            <div className="text-xs uppercase tracking-[0.3em] text-white/40 font-black">
              {filteredPosts.length} registres
            </div>
          </div>

          {loading && posts.length === 0 ? (
            <div className="min-h-[40vh] flex items-center justify-center">
              <Loader2 className="animate-spin text-[#ff7300]" size={48} />
            </div>
          ) : null}

          {error ? (
            <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-5 text-red-100 mb-6">
              <p className="font-bold mb-1">No s’ha pogut carregar el mur.</p>
              <p className="text-sm opacity-80">{error}</p>
              <button
                type="button"
                onClick={() => loadPosts(false)}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black uppercase tracking-widest text-black"
              >
                Reintentar
              </button>
            </div>
          ) : null}

          {!loading && !error && filteredPosts.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-black/30 p-8 text-center text-white/70">
              <p className="font-bold text-lg mb-2">El mur està buit.</p>
              <p>Esperant històries reals del poble.</p>
            </div>
          ) : null}

          {filteredPosts.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 items-start">
              {filteredPosts.map(post => {
                const id = post.uuid || post.id;
                const image = extractImage(post);
                const authorName = post.author_name || post.author || post.seller || 'Sóc de Poble';
                const authorAvatar = post.author_avatar || post.avatar_url || '/assets/system/ui/logo-socdepoble-cuadrat-verd.svg';
                const townName = post.town_name || post.towns?.name || 'La Torre de les Maçanes';
                const variant = post.type === 'market_item' || post.type === 'product' || post.type === 'mercat'
                  ? 'mercat'
                  : (post.type === 'event' || post.type === 'calendar' ? 'event' : 'post');

                return (
                  <UniversalCard
                    key={id}
                    item={post}
                    id={id}
                    type={post.type || 'post'}
                    title={extractTitle(post)}
                    excerpt={extractExcerpt(post)}
                    image={image}
                    authorName={authorName}
                    authorAvatar={authorAvatar}
                    townName={townName}
                    variant={variant}
                    viewMode="grid"
                  />
                );
              })}
            </div>
          ) : null}

          {!loading && hasMore && !searchTerm ? (
            <div className="flex justify-center py-10">
              <button
                type="button"
                onClick={() => loadPosts(true)}
                disabled={loadingMore}
                className="inline-flex items-center gap-2 rounded-full bg-[#ff7300] px-6 py-3 font-black uppercase tracking-widest text-black shadow-md hover:brightness-110 active:scale-95 disabled:opacity-60"
              >
                {loadingMore ? <Loader2 className="animate-spin" size={18} /> : null}
                {loadingMore ? 'Carregant...' : 'Carregar més'}
              </button>
            </div>
          ) : null}
        </div>
      </main>
    </div>
  );
}
