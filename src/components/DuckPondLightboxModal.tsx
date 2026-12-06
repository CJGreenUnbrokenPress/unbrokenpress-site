/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useState } from 'react';
import { MapPin, MessageCircle, Pin, Send, Trash2, X } from 'lucide-react';
import { DuckHouseBootstrapPayload } from '../data/duckHouseData';
import {
  DuckPondPost,
  MyPondReactionsMap,
  PondComment,
  PondReactionKey,
  syncPondCommentCreate,
  validateFamilyFriendlyPondText,
  WISHLIST_RIBBON_THRESHOLD,
} from '../data/duckPondData';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface DuckPondLightboxModalProps {
  post: DuckPondPost | null;
  myReactions: MyPondReactionsMap;
  isHostUnlocked: boolean;
  onClose: () => void;
  onToggleReaction: (postId: string, key: PondReactionKey) => void;
  onAddComment: (
    postId: string,
    comment: PondComment,
    bootstrap?: DuckHouseBootstrapPayload
  ) => void;
  onTogglePinPost: (postId: string) => void;
  onDeletePost: (postId: string) => void;
  onDeleteComment: (postId: string, commentId: string) => void;
}

export const DuckPondLightboxModal: React.FC<DuckPondLightboxModalProps> = ({
  post,
  myReactions,
  isHostUnlocked,
  onClose,
  onToggleReaction,
  onAddComment,
  onTogglePinPost,
  onDeletePost,
  onDeleteComment,
}) => {
  const [authorName, setAuthorName] = useState('');
  const [noteText, setNoteText] = useState('');
  const [commentError, setCommentError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!post) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [post, onClose]);

  useEffect(() => {
    setCommentError('');
  }, [post?.id]);

  if (!post) return null;

  const mine = myReactions[post.id] || {};
  const isWishlistFavorite = post.reactions.envy >= WISHLIST_RIBBON_THRESHOLD;

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCommentError('');

    const nameCheck = validateFamilyFriendlyPondText(authorName, 'name');
    if (!nameCheck.valid) {
      setCommentError(nameCheck.error || 'Please enter your name.');
      return;
    }

    const noteCheck = validateFamilyFriendlyPondText(noteText, 'kind note');
    if (!noteCheck.valid) {
      setCommentError(noteCheck.error || 'Please write a kind note.');
      return;
    }

    const cleanAuthor = authorName.trim().slice(0, 50);
    const cleanText = noteText.trim().slice(0, 220);

    const nextComment: PondComment = {
      id: `note_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      authorName: cleanAuthor,
      note: cleanText,
      createdAt: new Date().toISOString(),
    };

    setSubmitting(true);
    try {
      const res = await syncPondCommentCreate(post.id, cleanAuthor, cleanText);
      if (!res.ok) {
        setCommentError(res.error || 'Could not post your kind note. Please try again.');
        return;
      }
      onAddComment(post.id, nextComment, res.bootstrap);
      setNoteText('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#082428]/80 p-3 backdrop-blur-[3px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pond-lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#DFD5BE] bg-[#FAF6EE] text-[#143036] shadow-2xl lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Pond showcase photo"
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD5BE] bg-white/95 text-[#143036] shadow-md transition-colors hover:bg-[#0E4B52] hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Left Column: Full-Size Natural-Ratio Photo */}
        <div className="flex items-center justify-center bg-[#102E32] p-4 sm:p-6 lg:w-[56%] lg:min-h-[520px]">
          {post.imageUrl ? (
            <img
              src={resolveAssetUrl(post.imageUrl)}
              alt={`${post.collectorName}'s duck family — ${post.category}`}
              referrerPolicy="no-referrer"
              className="max-h-[48vh] w-auto max-w-full rounded-xl object-contain shadow-lg lg:max-h-[82vh]"
            />
          ) : (
            <div className="flex h-64 w-full flex-col items-center justify-center rounded-xl bg-[#184046] p-6 text-center text-white">
              <p className="font-display text-lg font-bold">{post.collectorName}</p>
              <p className="mt-1 text-xs text-[#BCE3DF]">{post.category}</p>
            </div>
          )}
        </div>

        {/* Right Column: Story, Reactions, Host Controls & Kind Notes */}
        <div className="flex flex-1 flex-col overflow-y-auto bg-[#FAF6EE] p-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-6 lg:max-h-[92vh]">
          <div className="space-y-3 pr-9">
            {/* Ribbons (Pinned & Pond Wish-List Favorite) */}
            {(post.pinned || isWishlistFavorite) && (
              <div className="flex flex-wrap items-center gap-2">
                {post.pinned && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#0E4B52] px-2.5 py-1 text-[11px] font-bold text-[#FDE68A]">
                    <span aria-hidden="true">📌</span>
                    <span>Pinned by Sandra</span>
                  </span>
                )}
                {isWishlistFavorite && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#E5B84B] bg-[#FEF3C7] px-2.5 py-1 text-[11px] font-bold text-[#78350F]">
                    <span aria-hidden="true">🌟</span>
                    <span>Pond Wish-List Favorite</span>
                  </span>
                )}
              </div>
            )}

            <div>
              <h2
                id="pond-lightbox-title"
                className="font-display text-2xl font-bold leading-tight text-[#143036]"
              >
                {post.collectorName}
              </h2>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#4C6469]">
                <span className="font-semibold text-[#0F766E]">{post.category}</span>
                {post.cityState && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                      {post.cityState}
                    </span>
                  </>
                )}
                {post.paddlingCount && post.paddlingCount > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#143036] tabular-nums">
                      🦆 {post.paddlingCount} Ducks in My Paddling!
                    </span>
                  </>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#224147]">{post.story}</p>
          </div>

          {/* 3 Joyful Toggleable Reaction Buttons */}
          <div className="mt-4 flex flex-wrap gap-2 border-y border-[#E5DAC2] py-3.5">
            <button
              type="button"
              aria-pressed={Boolean(mine.cute)}
              onClick={() => onToggleReaction(post.id, 'cute')}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                mine.cute
                  ? 'border-[#D97706] bg-[#FEF3C7] text-[#78350F]'
                  : 'border-[#DFD5BE] bg-white text-[#143036] hover:border-[#D97706]/60'
              }`}
            >
              <span aria-hidden="true">💛</span>
              <span>So Cute!</span>
              <span className="font-mono tabular-nums">{post.reactions.cute}</span>
            </button>

            <button
              type="button"
              aria-pressed={Boolean(mine.envy)}
              onClick={() => onToggleReaction(post.id, 'envy')}
              title="Ooh, adding this cutie to my wish list!"
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                mine.envy
                  ? 'border-[#C2410C] bg-[#FFEDD5] text-[#7C2D12]'
                  : 'border-[#DFD5BE] bg-white text-[#143036] hover:border-[#C2410C]/60'
              }`}
            >
              <span aria-hidden="true">🤩</span>
              <span>Sweet Duck Envy!</span>
              <span className="font-mono tabular-nums">{post.reactions.envy}</span>
            </button>

            <button
              type="button"
              aria-pressed={Boolean(mine.waddle)}
              onClick={() => onToggleReaction(post.id, 'waddle')}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                mine.waddle
                  ? 'border-[#0F766E] bg-[#CCFBF1] text-[#115E59]'
                  : 'border-[#DFD5BE] bg-white text-[#143036] hover:border-[#0F766E]/60'
              }`}
            >
              <span aria-hidden="true">🦆</span>
              <span>Happy Waddle!</span>
              <span className="font-mono tabular-nums">{post.reactions.waddle}</span>
            </button>
          </div>

          {/* 1-Tap Host Caretaking Bar (when Sandra's Booth Manager is unlocked) */}
          {isHostUnlocked && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#F5C563] bg-[#FFF8E6] px-3.5 py-2.5 text-xs">
              <span className="font-bold text-[#6D4407]">Sandra&rsquo;s Host Caretaking</span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onTogglePinPost(post.id)}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-[#0E4B52] px-3 py-2 text-xs font-bold text-white hover:bg-[#09363C] cursor-pointer whitespace-nowrap"
                >
                  <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{post.pinned ? 'Unpin Post' : 'Pin to Top of Pond'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeletePost(post.id);
                    onClose();
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Remove Post</span>
                </button>
              </div>
            </div>
          )}

          {/* Kind Neighborly Notes List */}
          <div className="mt-4 flex-1 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#143036]">
              <MessageCircle className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
              <span className="tabular-nums">
                Kind Neighborly Notes ({post.comments.length})
              </span>
            </div>

            {post.comments.length === 0 ? (
              <p className="rounded-xl border border-[#E5DAC2] bg-white px-3.5 py-3 text-xs text-[#5A7175]">
                Be the first neighbor to leave a kind note for {post.collectorName}!
              </p>
            ) : (
              <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                {post.comments.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-xl border border-[#E5DAC2] bg-white px-3.5 py-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#143036]">{c.authorName}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-[#6B8084]">
                          {new Date(c.createdAt).toLocaleDateString()}
                        </span>
                        {isHostUnlocked && (
                          <button
                            type="button"
                            onClick={() => onDeleteComment(post.id, c.id)}
                            aria-label={`Remove note by ${c.authorName}`}
                            className="inline-flex items-center gap-0.5 text-[10px] font-bold text-rose-700 hover:underline cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="mt-1 leading-relaxed text-[#355359]">{c.note}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Add Kind Note Form */}
            <form
              onSubmit={handleCommentSubmit}
              className="mt-3 rounded-xl border border-[#DFD5BE] bg-white p-3.5 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="pond-note-author" className="text-xs font-bold text-[#143036]">
                  Leave a Kind Note
                </label>
                <span className="font-mono text-[11px] tabular-nums text-[#6B8084]">
                  {noteText.length}/220
                </span>
              </div>
              <input
                id="pond-note-author"
                type="text"
                required
                maxLength={50}
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Your Name"
                className="min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]/60 px-3 py-2 text-base text-[#143036] focus:border-[#0F766E] focus:bg-white focus:outline-none"
              />
              <textarea
                id="pond-note-body"
                rows={2}
                required
                maxLength={220}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Write something kind & encouraging! (No links or profanity)"
                className="w-full rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]/60 px-3 py-2 text-base leading-relaxed text-[#143036] focus:border-[#0F766E] focus:bg-white focus:outline-none"
              />
              {commentError && (
                <p
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-[11px] font-semibold text-rose-800"
                >
                  {commentError}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#0D5F59] disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? 'Posting Note…' : 'Post Kind Note'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
