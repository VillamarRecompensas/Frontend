import './ErrorMessage.css';

const ErrorMessage = ({ 
  error, 
  onRetry, 
  type = 'default',
  showIcon = true,
  className = ''
}) => {
  const getErrorIcon = () => {
    switch (type) {
      case 'network':
        return '🌐';
      case 'auth':
        return '🔒';
      case 'server':
        return '🔧';
      case 'notfound':
        return '🔍';
      default:
        return '⚠️';
    }
  };

  const getErrorTitle = () => {
    switch (type) {
      case 'network':
        return 'Error de Conexión';
      case 'auth':
        return 'Error de Autenticación';
      case 'server':
        return 'Error del Servidor';
      case 'notfound':
        return 'No Encontrado';
      default:
        return 'Error';
    }
  };

  return (
    <div className={`error-message ${type} ${className}`}>
      <div className="error-content">
        {showIcon && (
          <div className="error-icon">
            {getErrorIcon()}
          </div>
        )}
        <div className="error-text">
          <h3 className="error-title">{getErrorTitle()}</h3>
          <p className="error-description">
            {typeof error === 'string' ? error : error?.message || 'Ha ocurrido un error inesperado'}
          </p>
        </div>
      </div>
      {onRetry && (
        <div className="error-actions">
          <button 
            onClick={onRetry}
            className="retry-button"
          >
            Intentar nuevamente
          </button>
        </div>
      )}
    </div>
  );
};

export default ErrorMessage;