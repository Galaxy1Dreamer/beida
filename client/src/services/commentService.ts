import apiClient from './api';
import type {
  Comment,
  CreateCommentRequest,
  UpdatePositionRequest,
  CommentStats,
} from '../types';

export const commentService = {
  async getAll(): Promise<Comment[]> {
    const response = await apiClient.get<Comment[]>('/comments');
    return response.data;
  },

  async getById(id: string): Promise<Comment> {
    const response = await apiClient.get<Comment>(`/comments/${id}`);
    return response.data;
  },

  async create(data: CreateCommentRequest): Promise<Comment> {
    const response = await apiClient.post<Comment>('/comments', data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/comments/${id}`);
  },

  async updatePosition(
    id: string,
    data: UpdatePositionRequest
  ): Promise<Comment> {
    const response = await apiClient.put<Comment>(
      `/comments/${id}/position`,
      data
    );
    return response.data;
  },

  async like(id: string): Promise<Comment> {
    const response = await apiClient.post<Comment>(`/comments/${id}/like`);
    return response.data;
  },

  async unlike(id: string): Promise<Comment> {
    // POST /:id/like is a toggle endpoint — it handles both like and unlike
    const response = await apiClient.post<Comment>(`/comments/${id}/like`);
    return response.data;
  },

  async getStats(): Promise<CommentStats> {
    const response = await apiClient.get<CommentStats>('/comments/stats');
    return response.data;
  },
};
