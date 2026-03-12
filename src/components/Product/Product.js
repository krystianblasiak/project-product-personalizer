import styles from './Product.module.scss';
import clsx from 'clsx';
import Button from '../Button/Button';
import { useState } from 'react';

const Product = props => {
  const [currentColor, setCurrentColor] = useState(props.colors[0]);
  const [currentSize, setCurrentSize] = useState(props.sizes[0].name);

  const prepareColorClassName = color => {
    return styles["color" + color[0].toUpperCase() + color.substr(1).toLowerCase()];
  };

  const getPrice = () => {
    return props.basePrice + props.sizes.find(element => element.name === currentSize).additionalPrice;
  };

  const prepareSummary = event => {
    event.preventDefault();
    const summary = {
      Name: props.title,
      Price: getPrice(),
      Size: currentSize,
      Color: currentColor
    };
    console.log("Summary");
    console.log("============");
    console.log("Name: ", props.title);
    console.log("Price: ", getPrice());
    console.log("Size: ", currentSize);
    console.log("Color: ", currentColor);
    console.log(summary);
  };

  return (
    <article className={styles.product}>
      <div className={styles.imageContainer}>
        <img
          className={styles.image}
          alt={props.title}
          src={`${process.env.PUBLIC_URL}/images/products/shirt-${props.name}--${currentColor}.jpg`} />
      </div>
      <div>
        <header>
          <h2 className={styles.name}>{props.title}</h2>
          <span className={styles.price}>Price: {getPrice()}$</span>
        </header>
        <form onSubmit={prepareSummary}>
          <div className={styles.sizes}>
            <h3 className={styles.optionLabel}>Sizes</h3>
            <ul className={styles.choices}>
              {props.sizes.map(size => <li key={size.name}><button type="button" className={clsx(size.name === currentSize && styles.active)} onClick={sizeChange => {setCurrentSize(size.name)}}>{size.name}</button></li>)}
            </ul>
          </div>
          <div className={styles.colors}>
            <h3 className={styles.optionLabel}>Colors</h3>
            <ul className={styles.choices}>
              {props.colors.map(color => <li key={color}><button type="button" className={clsx(prepareColorClassName(color), color === currentColor && styles.active)} onClick={colorChange=> {setCurrentColor(color)}} /></li>)}
            </ul>
          </div>
          <Button className={styles.button}>
            <span className="fa fa-shopping-cart" />
          </Button>
        </form>
      </div>
    </article>
  )
};

export default Product;