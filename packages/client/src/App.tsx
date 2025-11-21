import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UsersList } from './pages/UsersList';
import { UserForm } from './pages/UserForm';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Routes>
          <Route path="/" element={<UsersList />} />
          <Route path="/users/new" element={<UserForm />} />
          <Route path="/users/:id/edit" element={<UserForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
