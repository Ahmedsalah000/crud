import PostForm from '../../components/PostForm';
import PostList from '../../components/PostList';

export default async function PostsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Posts</h1>
      <PostForm />
      <PostList />
    </div>
  );
}
