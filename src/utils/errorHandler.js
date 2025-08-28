export const ErrorTypes = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR'
};

export const getErrorType = (error) => {
  if (!error.response) {
    if (error.code === 'ECONNABORTED') {
      return ErrorTypes.TIMEOUT_ERROR;
    }
    return ErrorTypes.NETWORK_ERROR;
  }

  const status = error.response.status;

  switch (status) {
    case 401:
      return ErrorTypes.AUTHENTICATION_ERROR;
    case 403:
      return ErrorTypes.AUTHORIZATION_ERROR;
    case 404:
      return ErrorTypes.NOT_FOUND;
    case 422:
    case 400:
      return ErrorTypes.VALIDATION_ERROR;
    case 500:
    case 502:
    case 503:
    case 504:
      return ErrorTypes.SERVER_ERROR;
    default:
      return ErrorTypes.UNKNOWN_ERROR;
  }
};

export const getErrorMessage = (error) => {
  const errorType = getErrorType(error);
  const serverMessage = error.response?.data?.message;

  switch (errorType) {
    case ErrorTypes.NETWORK_ERROR:
      return 'Error de conexión. Por favor, verifica tu conexión a internet.';
    case ErrorTypes.AUTHENTICATION_ERROR:
      return serverMessage || 'Credenciales inválidas. Por favor, inicia sesión nuevamente.';
    case ErrorTypes.AUTHORIZATION_ERROR:
      return serverMessage || 'No tienes permisos para realizar esta acción.';
    case ErrorTypes.VALIDATION_ERROR:
      return serverMessage || 'Los datos proporcionados no son válidos.';
    case ErrorTypes.NOT_FOUND:
      return serverMessage || 'El recurso solicitado no fue encontrado.';
    case ErrorTypes.SERVER_ERROR:
      return 'Error del servidor. Por favor, intenta nuevamente más tarde.';
    case ErrorTypes.TIMEOUT_ERROR:
      return 'La solicitud ha tardado demasiado tiempo. Por favor, intenta nuevamente.';
    default:
      return serverMessage || 'Ha ocurrido un error inesperado.';
  }
};

export const handleApiError = (error, showToast = null) => {
  const errorMessage = getErrorMessage(error);
  const errorType = getErrorType(error);

  console.error('API Error:', {
    type: errorType,
    message: errorMessage,
    originalError: error
  });

  if (showToast && typeof showToast === 'function') {
    showToast(errorMessage, 'error');
  }

  if (errorType === ErrorTypes.AUTHENTICATION_ERROR) {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    
    setTimeout(() => {
      window.location.href = '/login';
    }, 1000);
  }

  return {
    type: errorType,
    message: errorMessage,
    originalError: error
  };
};

export const createErrorBoundary = (fallbackComponent) => {
  return class ErrorBoundary extends React.Component {
    constructor(props) {
      super(props);
      this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
      return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
      console.error('Error Boundary caught an error:', error, errorInfo);
    }

    render() {
      if (this.state.hasError) {
        return fallbackComponent || <div>Something went wrong.</div>;
      }

      return this.props.children;
    }
  };
};