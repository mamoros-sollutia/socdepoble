import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Settings, Search, ArrowRight } from 'lucide-react';
import { MOCK_TOWNS } from '../../data/index';

const MAP_BBOX = '-0.61,38.50,-0.22,38.71';
const MAP_CENTER = '38.5919,-0.4184';

const ChatEmptyState = () => {
  const { t } = useTranslation();

  const featuredTowns = useMemo(() => MOCK_TOWNS.slice(0, 6), []);

  return (
    <div className="h-full min-h-0 w-full bg-[#111111] text-white flex flex-col overflow-hidden">
      <div className="shrink-0 h-[56px] bg-[#FF7300] px-3 sm:px-4 flex items-center gap-2 shadow-md">
        <div className="flex items-center flex-1 h-[36px] bg-white rounded-[28px] overflow-hidden">
          <div className="pl-4 pr-2 text-gray-500">
            <Search size={18} strokeWidth={3} />
          </div>
          <input
            readOnly
            value=""
            placeholder={t('chat.search_map_placeholder', 'CERCA AL MAPA...')}
            className="flex-1 w-full h-full bg-transparent text-gray-900 pr-4 py-0 m-0 text-[14px] leading-none font-bold outline-none placeholder:text-gray-800 placeholder:font-bold"
          />
        </div>
        <button
          type="button"
          className="w-[42px] h-[42px] flex items-center justify-center rounded-full text-white hover:bg-white/20 transition-colors shrink-0"
          title={t('chat.chat_options', 'Opcions de xat')}
        >
          <Settings size={26} strokeWidth={2.5} />
        </button>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar bg-[#000000]">
        <section className="p-3 sm:p-4">
          <div className="rounded-[28px] overflow-hidden border border-white/10 bg-[#111111] shadow-2xl">
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/10 bg-[#151515]">
              <div className="flex items-center gap-2 font-black text-white">
                <MapPin size={20} className="text-[#FF7300]" />
                <span className="uppercase tracking-[0.2em] text-[12px] sm:text-[13px]">
                  {t('chat.map_title', 'Pols del Territori')}
                </span>
              </div>
              <div className="text-[11px] font-black uppercase tracking-[0.2em] text-white/60">
                {featuredTowns.length} {t('chat.map_records', 'registres')}
              </div>
            </div>

            <div className="grid lg:grid-cols-[1fr_auto] min-h-[420px]">
              <div className="relative min-h-[420px] bg-[#dde8d7]">
                <iframe
                  title="Mapa del territori"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${MAP_BBOX}&layer=mapnik&marker=${MAP_CENTER}`}
                  className="absolute inset-0 w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-2 pointer-events-none">
                  {featuredTowns.map((town) => (
                    <div
                      key={town.id}
                      className="pointer-events-auto rounded-full bg-black/80 text-white shadow-lg border border-white/10 px-3 py-1.5 text-[12px] font-black flex items-center gap-2"
                    >
                      <span className="inline-flex w-5 h-5 rounded-full overflow-hidden bg-white/10 items-center justify-center shrink-0">
                        {town.avatar_url ? (
                          <img src={town.avatar_url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[10px]">{town.avatar || '•'}</span>
                        )}
                      </span>
                      <span className="whitespace-nowrap">{town.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="w-full lg:w-[320px] bg-[#111111] border-t lg:border-t-0 lg:border-l border-white/10 p-4 sm:p-5 flex flex-col gap-4">
                <div className="rounded-[24px] bg-white/5 border border-white/10 p-4">
                  <p className="m-0 text-[12px] uppercase tracking-[0.2em] text-white/50 font-black">
                    {t('chat.empty_title', 'No tens cap xat obert')}
                  </p>
                  <h2 className="m-0 mt-2 text-2xl font-black leading-tight text-[#FF7300]">
                    {t('chat.empty_heading', 'Escull una conversa o explora el mapa')}
                  </h2>
                  <p className="m-0 mt-3 text-[14px] leading-relaxed text-white/70">
                    {t(
                      'chat.empty_desc',
                      'Ací ha d’aparéixer la vista completa: xats, mapa i cartes del territori. Si no ho veus així, és que el layout encara no està connectat bé.'
                    )}
                  </p>
                </div>

                <div className="rounded-[24px] bg-[#FF7300] text-black p-4 shadow-lg">
                  <div className="flex items-center gap-2 font-black uppercase tracking-[0.2em] text-[11px]">
                    <ArrowRight size={16} />
                    <span>{t('chat.go_chat', 'Anar al xat')}</span>
                  </div>
                  <p className="m-0 mt-2 text-[14px] font-medium">
                    {t('chat.go_chat_desc', 'Fes clic a una conversa de l’esquerra per obrir el fil real.')}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {featuredTowns.slice(0, 4).map((town) => (
                    <div
                      key={town.id}
                      className="rounded-[22px] overflow-hidden border border-white/10 bg-white/5"
                    >
                      <div className="h-20 bg-black/20">
                        {town.image_url ? (
                          <img src={town.image_url} alt={town.title} className="w-full h-full object-cover" />
                        ) : null}
                      </div>
                      <div className="p-3">
                        <div className="font-black text-white text-[14px]">{town.title}</div>
                        <div className="text-white/60 text-[12px] mt-1">{town.post_subtitle}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ChatEmptyState;

