import Header from './components/Header';
import MessageList from './components/MessageList';
import ChatInput from './components/ChatInput';

const App = () => {
  return (
    <div className="flex h-screen flex-col bg-slate-950 text-slate-50">
      <Header />
      <main className="flex flex-1 flex-col">
        <div className="flex-1 overflow-hidden">
          <MessageList />
        </div>
      </main>
      <ChatInput />
    </div>
  );
};

export default App;


