import { useState, useEffect, useCallback, useRef } from 'react';
import { supabaseService } from '../core/services/supabaseService';

const PAGE_SIZE = 24;

const dedupePosts = (items) => {
  const seen = new Set();
  return (Array.isArray(items) ? items : []).filter((post) => {
    const id = post?.uuid || post?.id;
    if (!id) return true;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
};

export const useFeedData = ({
  activeTown,
  customPosts,
  isPlayground = false,
  selectedRole = 'tot'
}) => {
  const [postsState, setPostsState] = useState(customPosts || []);
  const [loading, setLoading] = useState(!customPosts);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const pageRef = useRef(0);

  const fetchPosts = useCallback(async (append = false) => {
    if (customPosts) {
      setPostsState(customPosts);
      setLoading(false);
      setLoadingMore(false);
      setHasMore(false);
      return;
    }

    const nextPage = append ? pageRef.current + 1 : 0;
    pageRef.current = nextPage;

    if (append) setLoadingMore(true);
    else setLoading(true);

    try {
      const response = await supabaseService.getPosts(
        selectedRole || 'tot',
        activeTown || null,
        nextPage,
        PAGE_SIZE,
        isPlayground
      );

      const fetchedPosts = Array.isArray(response) ? response : (response?.data || []);
      if (append) {
        setPostsState(prev => dedupePosts([...(prev || []), ...fetchedPosts]));
      } else {
        setPostsState(dedupePosts(fetchedPosts));
      }
      setHasMore(fetchedPosts.length === PAGE_SIZE);
      setError(null);
    } catch (err) {
      setError(err?.message || String(err));
      if (!append) setPostsState([]);
      setHasMore(false);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [activeTown, customPosts, isPlayground, selectedRole]);

  useEffect(() => {
    if (customPosts) {
      setPostsState(customPosts);
      setLoading(false);
      setHasMore(false);
      return;
    }

    pageRef.current = 0;
    fetchPosts(false);
  }, [activeTown, customPosts, fetchPosts]);

  return {
    posts: postsState,
    setPosts: setPostsState,
    userConnections: [],
    loading,
    error,
    page: pageRef.current,
    hasMore,
    loadingMore,
    fetchPosts
  };
};
