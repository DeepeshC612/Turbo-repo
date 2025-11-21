import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../db';
import { UserDTO } from '@monorepo/shared';

interface UserCreationAttributes extends Optional<UserDTO, 'id' | 'createdAt' | 'updatedAt'> {}

class User extends Model<UserDTO, UserCreationAttributes> implements UserDTO {
  declare id: number;
  declare name: string;
  declare email: string;
  declare createdAt: Date;
  declare updatedAt: Date;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'users',
    timestamps: true,
  }
);

export default User;
