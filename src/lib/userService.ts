import { axiosClient } from './axiosCliente';

export interface User {
  _id: string;
  username: string;
  status: 'active' | 'inactive';
}

export interface CreateUserDto {
  username: string;
  password: string;
}

export const userService = {
  getUsers: async (params?: {
    search?: string;
    status?: string;
    page?: number;
    limit?: number;
    sort?: string;
  }) => {
    const res = await axiosClient.get('/users', { params });
    return res.data;
  },

  createUser: async (data: CreateUserDto) => {
    const res = await axiosClient.post('/users', data);
    return res.data;
  },

  updateUser: async (id: string, data: Partial<CreateUserDto>) => {
    const res = await axiosClient.put(`/users/${id}`, data);
    return res.data;
  },

  deleteUser: async (id: string) => {
    const res = await axiosClient.delete(`/users/${id}`);
    return res.data;
  },

  toggleUserStatus: async (id: string) => {
    const res = await axiosClient.patch(`/users/${id}/toggle`);
    return res.data;
  },
};
