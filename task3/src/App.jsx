import PostForm from './components/PostForm';
import PostList from './components/PostList';

const App = () => {
  return (
    <div className="app">
      <header>
        <h1>React-Redux Posts App</h1>
      </header>
      <main>
        <PostForm />
        <PostList />
      </main>
    </div>
  );
};

export default App;
