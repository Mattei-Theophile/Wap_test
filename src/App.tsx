import AddPostComponent from "./component/AddPostComponent";
import ViewPostComponent from "./component/ViewPostComponent";
import './App.css'
import usePost from "./hooks/usePost.ts";

const App = () => {
   const usePosts = usePost()


  return (
      <div className="container">
        <h1>Posts app</h1>
        <div className="flex-row">
          <div className="flex-large">
            <h2>Add post</h2>

            <AddPostComponent usePosts={usePosts} />
          </div>
          <div className="flex-large">
            <h2>View posts</h2>

            <ViewPostComponent usePosts={usePosts} />
          </div>
        </div>
      </div>
  )
}

export default App
