import {useEffect, useMemo, useState} from "react";
import data from "../data/fixtures";
import type {Post} from "../types/Post.ts";

export default function usePost() {
    const [ posts, setPosts ] = useState(data)
    useEffect( () => {
        setPosts(data)
    }, [])


    const nextIndex = useMemo(() => (posts.length % 6 ) + 1, [posts.length])

    function handleAddPost(post: Post ){
        post.number = nextIndex
        console.log(post.number)
        // default value to protect the input in the list
        if (post.number === 0 ) return;

        setPosts([...posts, post])
        console.log(post)
        console.log(posts[posts.length-1])
    }

    function handleSortByTag(){

        setPosts([...posts].sort((a, b) =>
            // take the firs tag, remove the space. Then sort alphabetically
            a.tags[0].trim().localeCompare(b.tags[0].trim())
        ))
    }

    function handleSortByNumber(){
        setPosts([...posts].sort((a, b) => a.number - b.number))
    }

    return {
        posts,
        handleAddPost,
        handleSortByTag,
        handleSortByNumber
    }

}