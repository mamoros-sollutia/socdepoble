import React from 'react';
import UniversalCardHeader from './UniversalCard.Header';
import UniversalCardMedia from './UniversalCard.Media';
import UniversalCardBody from './UniversalCard.Body';
import ActionBar from '../ActionBar';
import styles from './UniversalCard.module.css';
import { SDP } from '../../../lib/eventBus';
import { useLayout } from '../../../contexts/LayoutContext';
import { useNavigate } from 'react-router-dom';
import { getCardRoute } from '../../../services/routeService';

const resolveCardUrl = ({ item, type, id, slug, variant }) => {
  const resolvedItem = item || {};
  return getCardRoute(
    {
      ...resolvedItem,
      id: id || resolvedItem.id || resolvedItem.uuid,
      slug: slug || resolvedItem.slug
    },
    variant || type || resolvedItem.type
  );
};

const UniversalCard = ({
  item,
  // Primitive Props for React.memo efficiency
  id,
  type = 'post',
  title = 'Sóc de Poble',
  subtitle,
  excerpt,
  price,
  image,
  videoUrl,
  authorName,
  avatarName,
  authorAvatar,
  avatarSrc,
  townName,
  displayAuthor,
  displayTown,
  slug,
  onClick,
  
  // Presentation Props
  variant   = 'post',
  viewMode  = 'grid',
  onNavigate,
  children,
  className = '',
  seniorMode = false,
  footer
}) => {
  const navigate = useNavigate();
  const resolvedItem = item || {};
  const resolvedId = id || resolvedItem.id || resolvedItem.uuid;
  const resolvedType = type || resolvedItem.type || 'post';
  const resolvedTitle = title || resolvedItem.title || resolvedItem.name || 'Sóc de Poble';
  const resolvedSubtitle = subtitle || resolvedItem.subtitle || resolvedItem.post_subtitle || '';
  const resolvedExcerpt = excerpt || resolvedItem.excerpt || resolvedItem.content || resolvedItem.description || '';
  const resolvedPrice = price ?? resolvedItem.price;
  const resolvedImage = image || (Array.isArray(resolvedItem.image_url) ? resolvedItem.image_url[0] : resolvedItem.image_url) || resolvedItem.image || null;
  const resolvedVideoUrl = videoUrl || resolvedItem.video_url || resolvedItem.videoUrl;
  const resolvedAuthorName = authorName || avatarName || displayAuthor || resolvedItem.author_name || resolvedItem.author || resolvedItem.seller || 'Sóc de Poble';
  const resolvedAuthorAvatar = authorAvatar || avatarSrc || resolvedItem.author_avatar || resolvedItem.avatar_url;
  const resolvedTownName = townName || displayTown || resolvedItem.town_name || resolvedItem.towns?.name || resolvedItem.location?.town || '';
  const resolvedSlug = slug || resolvedItem.slug || resolvedId;
  const cardUrl = resolveCardUrl({ item: resolvedItem, type: resolvedItem.type || resolvedType, id: resolvedId, slug: resolvedSlug, variant: resolvedItem.type || variant || resolvedType });
  const hasMedia = Boolean(resolvedImage || resolvedVideoUrl);
  const { hideActionBar } = useLayout();
  const clickHandler = typeof onNavigate === 'function' ? onNavigate : (typeof onClick === 'function' ? onClick : null);
  const clickableUrl = !clickHandler && cardUrl && cardUrl !== '/' ? cardUrl : null;
  const handleCardClick = (e) => {
    if (e && e.target !== e.currentTarget) return;
    if (clickHandler) {
      clickHandler(resolvedItem);
      return;
    }
    if (clickableUrl) navigate(clickableUrl);
  };
  const handleCardKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick(e);
    }
  };

  const isMarket = variant === 'mercat' || resolvedType === 'market_item' || resolvedType === 'product';
  const primaryLabel = isMarket ? 'AFEGIR' : 'CONNECTAR';
  const primaryEvent = isMarket ? 'ADD_CART' : 'CONNECT';

  return (
    <article
      className={`${styles.universalCard} ${className}`.trim()}
      onClick={clickHandler || clickableUrl ? handleCardClick : undefined}
      onKeyDown={clickHandler || clickableUrl ? handleCardKeyDown : undefined}
      role={clickHandler || clickableUrl ? 'link' : undefined}
      tabIndex={clickHandler || clickableUrl ? 0 : undefined}
      style={clickHandler || clickableUrl ? { cursor: 'pointer' } : undefined}
      data-variant={variant}
      data-viewmode={viewMode}
      data-senior={seniorMode ? 'true' : undefined}
      data-post-id={resolvedId}
      aria-label={resolvedTitle}
    >
      <UniversalCardHeader
        displayAuthor={resolvedAuthorName}
        avatarSrc={resolvedAuthorAvatar}
        displayTown={resolvedTownName}
      />

      {hasMedia ? (
        <UniversalCardMedia
          displayImage={resolvedImage}
          displayTitle={resolvedTitle}
          videoUrl={resolvedVideoUrl}
          className={styles.cardMedia}
        />
      ) : null}

      <UniversalCardBody
        item={resolvedItem}
        displayTitle={resolvedTitle}
        displayExcerpt={resolvedExcerpt}
        subtitle={resolvedSubtitle}
        price={resolvedPrice}
        cardUrl={cardUrl}
      >
        {children}
      </UniversalCardBody>

      {/* Footer slot opcional (Grok) per a quan s'embeu al Layout */}
      {footer !== undefined ? footer : (
        !hideActionBar && (
          <div className={styles.cardActionBar}>
            <ActionBar
              entityId={resolvedId}
              entityType={resolvedType}
              entityTitle={resolvedTitle}
              primaryLabel={primaryLabel}
              primaryEvent={primaryEvent}
            />
          </div>
        )
      )}
    </article>
  );
};

export default React.memo(UniversalCard);
