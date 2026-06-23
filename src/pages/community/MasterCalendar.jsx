import React, { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Clock3, MapPin } from 'lucide-react';
import UniversalPage from '../public/UniversalPage';
import { supabaseService } from '../../core/services/supabaseService';
import StatusLoader from '../../components/ui/StatusLoader';

const formatDateKey = (value) => {
  if (!value) return 'sense-data';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return 'sense-data';
  return d.toISOString().slice(0, 10);
};

const formatDateLabel = (value) => {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return 'Data desconeguda';
  return d.toLocaleDateString('ca-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const extractTitle = (post) => {
  const candidates = [
    post?.title,
    post?.seo_title,
    post?.name,
    post?.author_name ? `Activitat de ${post.author_name}` : null,
    post?.author ? `Publicació de ${post.author}` : null,
  ].filter(Boolean);
  if (candidates.length > 0) return candidates[0];
  const firstLine = String(post?.content || post?.description || '').split('\n')[0].trim();
  return firstLine.replace(/^[#*\s]+/, '').slice(0, 90) || 'Esdeveniment';
};

const extractExcerpt = (post) => {
  const raw = post?.content || post?.description || post?.excerpt || '';
  return String(raw).trim().slice(0, 220);
};

const EventCard = ({ event }) => {
  const when = new Date(event.created_at);
  const time = Number.isNaN(when.getTime())
    ? ''
    : when.toLocaleTimeString('ca-ES', { hour: '2-digit', minute: '2-digit' });

  return (
    <article className="rounded-[28px] overflow-hidden border border-white/10 bg-[#111111] shadow-xl">
      {event.image_url ? (
        <div className="h-44 bg-black overflow-hidden">
          <img
            src={Array.isArray(event.image_url) ? event.image_url[0] : event.image_url}
            alt={event.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
      ) : null}

      <div className="p-5 text-white">
        <div className="flex items-center gap-2 text-[#FF7300] font-black uppercase tracking-[0.2em] text-[11px]">
          <CalendarDays size={14} />
          <span>{formatDateLabel(event.created_at)}</span>
        </div>

        <h3 className="mt-3 text-[22px] leading-tight font-black text-white">
          {event.title}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-3 text-white/70 text-sm">
          {event.author_name ? (
            <span className="font-semibold">{event.author_name}</span>
          ) : null}
          {event.town_name ? (
            <span className="inline-flex items-center gap-1">
              <MapPin size={14} className="text-[#FF7300]" />
              {event.town_name}
            </span>
          ) : null}
          {time ? (
            <span className="inline-flex items-center gap-1">
              <Clock3 size={14} className="text-[#FF7300]" />
              {time}
            </span>
          ) : null}
        </div>

        {event.excerpt ? (
          <p className="mt-4 text-white/75 leading-relaxed text-[15px]">
            {event.excerpt}
          </p>
        ) : null}
      </div>
    </article>
  );
};

export default function MasterCalendar() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    let alive = true;

    const load = async () => {
      try {
        const response = await supabaseService.getPosts('tot', null, 0, 60, false);
        const fetched = Array.isArray(response) ? response : (response?.data || []);
        if (!alive) return;
        setPosts(fetched);
        setError(null);
      } catch (err) {
        if (!alive) return;
        setError(err?.message || 'No s’ha pogut carregar l’agenda');
      } finally {
        if (alive) setLoading(false);
      }
    };

    load();
    return () => {
      alive = false;
    };
  }, []);

  const events = useMemo(() => {
    return posts
      .map((post) => ({
        id: post.uuid || post.id,
        created_at: post.created_at,
        title: extractTitle(post),
        excerpt: extractExcerpt(post),
        author_name: post.author_name || post.author || post.seller || 'Sóc de Poble',
        town_name: post.town_name || post.towns?.name || 'La Torre de les Maçanes',
        image_url: post.image_url || post.image,
      }))
      .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
  }, [posts]);

  const groupedEvents = useMemo(() => {
    const groups = new Map();
    events.forEach((event) => {
      const key = formatDateKey(event.created_at);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(event);
    });
    return Array.from(groups.entries()).map(([dateKey, items]) => ({
      dateKey,
      dateLabel: formatDateLabel(items[0]?.created_at),
      items,
    }));
  }, [events]);

  return (
    <UniversalPage
      title="Esdeveniments"
      subtitle="Agenda real del sistema basada en publicacions i dates"
      icon="📅"
      backUrl="/"
    >
      {loading ? (
        <div className="py-16">
          <StatusLoader type="loading" message="Carregant l'agenda..." />
        </div>
      ) : error ? (
        <div className="py-16">
          <StatusLoader type="error" message={error} />
        </div>
      ) : groupedEvents.length === 0 ? (
        <div className="py-16">
          <StatusLoader type="empty" message="No hi ha esdeveniments disponibles ara mateix." />
        </div>
      ) : (
        <div className="space-y-8">
          <section className="rounded-[28px] bg-[#111111] border border-white/10 p-5 text-white shadow-xl">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <p className="m-0 text-[11px] uppercase tracking-[0.2em] text-white/50 font-black">
                  Agendes detectades
                </p>
                <h2 className="m-0 mt-2 text-3xl font-black text-[#FF7300]">
                  {events.length} publicacions amb data
                </h2>
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-white/40 font-black">
                Calendari automàtic
              </div>
            </div>
          </section>

          <div className="space-y-8">
            {groupedEvents.map((group) => (
              <section key={group.dateKey} className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#FF7300]" />
                  <h3 className="m-0 text-xl font-black text-[#111111] uppercase tracking-wide">
                    {group.dateLabel}
                  </h3>
                  <div className="h-px flex-1 bg-black/10" />
                  <span className="text-xs font-black uppercase tracking-[0.25em] text-black/40">
                    {group.items.length} registres
                  </span>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  {group.items.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </UniversalPage>
  );
}
