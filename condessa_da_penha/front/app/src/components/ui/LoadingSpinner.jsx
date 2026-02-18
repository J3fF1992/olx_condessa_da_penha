/**
 * LoadingSpinner - Componente de loading reutilizável
 * 
 * Uso:
 * <LoadingSpinner /> // spinner padrão
 * <LoadingSpinner size="lg" /> // spinner grande
 * <LoadingSpinner fullscreen /> // spinner fullscreen
 * <LoadingSpinner text="Carregando dados..." /> // com texto
 */

export const LoadingSpinner = ({ 
  size = 'md', 
  fullscreen = false, 
  text = null,
  color = 'primary'
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
    xl: 'w-16 h-16 border-4',
  };

  const colorClasses = {
    primary: 'border-emerald-500 border-t-transparent',
    white: 'border-white border-t-transparent',
    gray: 'border-gray-500 border-t-transparent',
  };

  const spinnerElement = (
    <div className="flex flex-col items-center justify-center gap-3">
      <div 
        className={`
          ${sizeClasses[size]} 
          ${colorClasses[color]}
          rounded-full 
          animate-spin
        `}
      />
      {text && (
        <p className="text-sm text-gray-600 dark:text-gray-400 animate-pulse">
          {text}
        </p>
      )}
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-xl">
          {spinnerElement}
        </div>
      </div>
    );
  }

  return spinnerElement;
};

/**
 * LoadingOverlay - Overlay de loading para cobrir uma seção
 */
export const LoadingOverlay = ({ text = 'Carregando...', show = true }) => {
  if (!show) return null;

  return (
    <div className="absolute inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
      <LoadingSpinner text={text} />
    </div>
  );
};

/**
 * LoadingPage - Loading de página inteira
 */
export const LoadingPage = ({ text = 'Carregando...' }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-gray-900 dark:to-gray-800">
      <LoadingSpinner size="xl" text={text} />
    </div>
  );
};
