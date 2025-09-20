import React, { createContext, useContext, useEffect, useState } from 'react';
import database from '@/database';
import { seedDatabase } from '@/database/seedData';

interface DatabaseContextType {
  database: typeof database;
  isReady: boolean;
}

const DatabaseContext = createContext<DatabaseContextType | null>(null);

export const DatabaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initializeDatabase = async () => {
      try {
        // Seed the database with initial data
        await seedDatabase();
        setIsReady(true);
        console.log('Database initialized successfully');
      } catch (error) {
        console.error('Failed to initialize database:', error);
      }
    };

    initializeDatabase();
  }, []);

  return (
    <DatabaseContext.Provider value={{ database, isReady }}>
      {children}
    </DatabaseContext.Provider>
  );
};

export const useAppDatabase = () => {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useAppDatabase must be used within a DatabaseProvider');
  }
  return context;
};