import apiClient from './api';
import type { User } from '../types';

export const userService = {
  async getAll(): Promise<User[]> {
    const response = await apiClient.get<User[]>('/users');
    return response.data;
  },

  async getById(id: string): Promise<User> {
    const response = await apiClient.get<User>(`/users/${id}`);
    return response.data;
  },

  async getUnreadCounts(): Promise<Record<string, number>> {
    const response = await apiClient.get<Record<string, number>>(
      '/users/notifications/unread'
    );
    return response.data;
  },
};
