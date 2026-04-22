import styles from '../styles/PostComponent.module.css'

export default function Tag(props : {tagName : String}){

    return (

        <p className={styles.Tags}>
            {props.tagName}
        </p>

    )
}