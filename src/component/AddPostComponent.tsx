import React from "react";
import usePost from "../hooks/usePost.ts";

export default function AddPostComponent(props : {usePosts : ReturnType<typeof usePost>}){
    const [form, setForm] = React.useState<{
        number: number,
        content: string,
        tags: string,
        author: string
    }>({
        number: 0,
        content: "",
        tags: "",
        author: "",
    });

    function handleChangeInput(e : React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>){

        setForm((prev) => ({
            ...prev,
            [e.target.name] : e.target.value
        }));
    }

    function handleSubmit(e :React.SubmitEvent<HTMLFormElement>){
        e.preventDefault();
        props.usePosts.handleAddPost({
            ...form,
            tags: form.tags.trim().split(" "),
        })

    }

    return (
        <div>

            <form onSubmit={handleSubmit}>

                <label>Content</label>
                <textarea name="content" value={form.content} onChange={handleChangeInput} required/>

                <label> Tags </label>
                <input type="text" name="tags" value={form.tags ?? ""} onChange={handleChangeInput} required/>

                <label> Author </label>
                <input type="text" name="author" value={form.author} onChange={handleChangeInput} required/>

                <input type="submit" value="Submit" />
            </form>

        </div>
    )
}