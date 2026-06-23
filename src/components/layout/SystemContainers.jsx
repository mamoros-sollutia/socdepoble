import React from 'react';

export const RootPageContainer = React.forwardRef(function RootPageContainer(
  { children, className = '', ...props },
  ref
) {
  return (
    <section
      ref={ref}
      className={`flex flex-col min-h-full w-full ${className}`.trim()}
      {...props}
    >
      {children}
    </section>
  );
});

RootPageContainer.displayName = 'RootPageContainer';

export const useSystemEnvironment = () => {
  const [env, setEnv] = React.useState(() => {
    if (typeof window === 'undefined') return 'root';
    return window.innerWidth >= 1200 ? 'root' : 'content';
  });

  React.useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onResize = () => {
      setEnv(window.innerWidth >= 1200 ? 'root' : 'content');
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return { env };
};
