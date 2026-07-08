import { create } from 'zustand';
import type { Comment, CardPosition } from '../types';

interface CommentState {
  comments: Comment[];
  totalCount: number;
  cardPositions: Record<string, CardPosition>;
  likedComments: Set<string>;
  likeCounts: Record<string, number>;
  isDragging: boolean;
  dragTargetId: string | null;

  setComments: (comments: Comment[]) => void;
  addComment: (comment: Comment) => void;
  removeComment: (id: string) => void;
  updateComment: (comment: Comment) => void;
  setCardPosition: (id: string, position: CardPosition) => void;
  toggleLike: (commentId: string) => void;
  setLikeCount: (commentId: string, count: number) => void;
  setTotalCount: (count: number) => void;
  setDragging: (
    isDragging: boolean,
    dragTargetId?: string | null
  ) => void;
}

export const useCommentStore = create<CommentState>((set) => ({
  comments: [],
  totalCount: 0,
  cardPositions: {},
  likedComments: new Set(),
  likeCounts: {},
  isDragging: false,
  dragTargetId: null,

  setComments: (comments) =>
    set({
      comments,
      totalCount: comments.length,
    }),

  addComment: (comment) =>
    set((state) => ({
      comments: [comment, ...state.comments],
      totalCount: state.totalCount + 1,
    })),

  removeComment: (id) =>
    set((state) => ({
      comments: state.comments.filter((c) => c.id !== id),
      totalCount: state.totalCount - 1,
    })),

  updateComment: (comment) =>
    set((state) => ({
      comments: state.comments.map((c) =>
        c.id === comment.id ? comment : c
      ),
    })),

  setCardPosition: (id, position) =>
    set((state) => ({
      cardPositions: { ...state.cardPositions, [id]: position },
    })),

  toggleLike: (commentId) =>
    set((state) => {
      const newLiked = new Set(state.likedComments);
      const newCounts = { ...state.likeCounts };
      if (newLiked.has(commentId)) {
        newLiked.delete(commentId);
        newCounts[commentId] = Math.max(0, (newCounts[commentId] || 1) - 1);
      } else {
        newLiked.add(commentId);
        newCounts[commentId] = (newCounts[commentId] || 0) + 1;
      }
      return { likedComments: newLiked, likeCounts: newCounts };
    }),

  setLikeCount: (commentId, count) =>
    set((state) => ({
      likeCounts: { ...state.likeCounts, [commentId]: count },
    })),

  setTotalCount: (count) => set({ totalCount: count }),

  setDragging: (isDragging, dragTargetId = null) =>
    set({ isDragging, dragTargetId }),
}));
