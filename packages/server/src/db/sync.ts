import sequelize from './index';
import User from '../models/user.model';

async function syncDatabase() {
  try {
    await sequelize.authenticate();
    console.log('Database connection established.');

    // Sync all models
    await sequelize.sync({ force: true });
    console.log('All models were synchronized successfully.');

    // Seed sample users
    await User.bulkCreate([
      {
        name: 'John Doe',
        email: 'john.doe@example.com',
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
      },
    ]);
    console.log('Sample users created.');

    await sequelize.close();
    console.log('Database sync completed.');
  } catch (error) {
    console.error('Database sync failed:', error);
    process.exit(1);
  }
}

syncDatabase();
