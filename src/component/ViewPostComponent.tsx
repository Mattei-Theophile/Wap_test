import PostComponent from "./PostComponent.tsx";
import styles from '../styles/ViewPostComponent.module.css'
import type {Post} from "../types/Post.ts";
import usePost from "../hooks/usePost.ts";

export default function ViewPostComponent( props : {usePosts : ReturnType<typeof usePost>}) {
    return (
        <div>
            <div className={styles.Sort}>
                <button onClick={props.usePosts.handleSortByTag}> Sort by Tag </button>
                <button onClick={props.usePosts.handleSortByNumber}> Sort by Number </button>
            </div>

            <div className={styles.Posts}>
                {props.usePosts.posts.map((post : Post, index) => (
                    <PostComponent key={`${post.author}_${post.number}_${index}`} post={post} />
                ))}
            </div>


        </div>

    )
}