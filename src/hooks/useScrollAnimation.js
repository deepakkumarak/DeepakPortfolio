import { useEffect, useRef } from 'react';

function useScrollAnimation() {

    const elementRef = useRef(null);

    useEffect(() => {

        const element = elementRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {

                if (entry.isIntersecting) {
                    element.classList.add('visible');
                    observer.unobserve(element);
                }

            },
            {
                threshold: 0.15
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };

    }, []);

    return elementRef;
}

export default useScrollAnimation;