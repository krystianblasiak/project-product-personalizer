import styles from "./ProductImage.module.scss";

const ProductImage = props => {

    return (
    <div className={styles.imageContainer}>
        <img
            className={styles.image}
            alt={props.title}
            src={props.src}
        />
    </div>
    );
};

export default ProductImage;