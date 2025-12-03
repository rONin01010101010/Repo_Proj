const Card = ({ children, className = '', title = null, footer = null, onClick = null }) => {
  const cardClass = `card ${onClick ? 'card-clickable' : ''} ${className}`;

  return (
    <div className={cardClass} onClick={onClick}>
      {title && (
        <div className="card-header">
          <h3 className="card-title">{title}</h3>
        </div>
      )}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
};

export default Card;
