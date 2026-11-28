import { mockTasks } from './data/mockTasks';
import { Board } from './components/Board';
import { Header } from './components/Header';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-6xl p-6">
        <Board initialTasks={mockTasks} />
      </main>
    </div>
  );
}