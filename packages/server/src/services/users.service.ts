import User from '../models/user.model';
import { UserDTO, UserInput } from '@monorepo/shared';

export class UsersService {
  async list(): Promise<UserDTO[]> {
    const users = await User.findAll({
      order: [['createdAt', 'DESC']],
    });
    return users.map(user => user.toJSON());
  }

  async get(id: number): Promise<UserDTO | null> {
    const user = await User.findByPk(id);
    return user ? user.toJSON() : null;
  }

  async create(input: UserInput): Promise<UserDTO> {
    const user = await User.create(input);
    return user.toJSON();
  }

  async update(id: number, input: Partial<UserInput>): Promise<UserDTO | null> {
    const user = await User.findByPk(id);
    if (!user) {
      return null;
    }
    await user.update(input);
    return user.toJSON();
  }

  async delete(id: number): Promise<boolean> {
    const user = await User.findByPk(id);
    if (!user) {
      return false;
    }
    await user.destroy();
    return true;
  }
}

export const usersService = new UsersService();
