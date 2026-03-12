import styles from './Product.module.scss';
import ProductImage from '../ProductImage/ProductImage';
import ProductForm from '../ProductForm/ProductForm';

import { useState } from 'react';
import PropTypes from "prop-types";

const Product = props => {
  const [currentColor, setCurrentColor] = useState(props.colors[0]);
  const [currentSize, setCurrentSize] = useState(props.sizes[0].name);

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
      <ProductImage title={props.title} name={props.name} color={currentColor} />
      <div>
        <header>
          <h2 className={styles.name}>{props.title}</h2>
          <span className={styles.price}>Price: {getPrice()}$</span>
        </header>
        <ProductForm onSubmit={prepareSummary} sizes={props.sizes} currentSize={currentSize} setCurrentSize={setCurrentSize} colors={props.colors} currentColor={currentColor} setCurrentColor={setCurrentColor} ></ProductForm>
      </div>
    </article>
  )
};

Product.propTypes = {
  title: PropTypes.string.isRequired,
  basePrice: PropTypes.number.isRequired,
  sizes: PropTypes.array.isRequired,
  name: PropTypes.string.isRequired,
  colors: PropTypes.array.isRequired
};

export default Product;
