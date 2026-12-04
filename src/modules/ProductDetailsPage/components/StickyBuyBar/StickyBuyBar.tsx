import classNames from 'classnames';
import styles from './StickyBuyBar.module.scss';

type Props = {
  isVisible: boolean;
  image: string;
  title: string;
  price: number;
  fullPrice: number;
  buttonText: string;
  hoverText?: string;
  isAdded: boolean;
  isDisabled: boolean;
  onClick: () => void;
};

export const StickyBuyBar = ({
  isVisible,
  image,
  title,
  price,
  fullPrice,
  buttonText,
  hoverText,
  isAdded,
  isDisabled,
  onClick,
}: Props) => (
  <div
    className={classNames(styles.bar, { [styles.visible]: isVisible })}
    data-sticky-bar={isVisible ? 'visible' : 'hidden'}
    aria-hidden={!isVisible}
  >
    <img
      src={`${import.meta.env.BASE_URL}${image}`}
      alt=""
      className={styles.image}
    />

    <div className={styles.info}>
      <p className={styles.title}>{title}</p>

      <p className={styles.prices}>
        <span className={styles.price}>${price}</span>

        {fullPrice > price && (
          <span className={styles.fullPrice}>${fullPrice}</span>
        )}
      </p>
    </div>

    <button
      type="button"
      className={classNames(styles.button, {
        [styles.buttonAdded]: isAdded,
        [styles.hoverSwap]: hoverText,
      })}
      disabled={isDisabled}
      tabIndex={isVisible ? 0 : -1}
      onClick={onClick}
    >
      {hoverText ? (
        <>
          <span>{buttonText}</span>
          <span>{hoverText}</span>
        </>
      ) : (
        buttonText
      )}
    </button>
  </div>
);
