import Tag from "./Tag.tsx";
import styles from '../styles/PostComponent.module.css'

export default function PostComponent( props:{post: {content: string, tags: String[], author: string}}) {


    return (
        <div className={styles.Post_container}>
            <div className={styles.Content}>
                <p className={styles.Author}>
                    {props.post.author}
                </p>

                <p>
                    {props.post.content}
                </p>
            </div>

            <hr style={{color: '#b3b3b3'}}/>

            <div className={styles.Tags_container}>
                {props.post.tags.map((tagName, index) => (

                    <Tag key={`${tagName.trim()}-${index}`} tagName={tagName} />

                ))}
            </div>


        </div>
    )
}