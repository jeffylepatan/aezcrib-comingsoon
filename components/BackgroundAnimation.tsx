import React, { useMemo } from 'react';

const BackgroundAnimation: React.FC = () => {
    const stars = useMemo(() => {
        const numStars = 200;
        return Array.from({ length: numStars }).map((_, i) => ({
            id: i,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            size: `${Math.random() * 2 + 1}px`, // stars are 1px to 3px
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${Math.random() * 5 + 5}s`, // twinkle lasts 5-10s
        }));
    }, []);

    const meteors = useMemo(() => {
        const numMeteors = 15;
        return Array.from({ length: numMeteors }).map((_, i) => {
            const startsOnBottom = Math.random() > 0.5;
            return {
                id: i,
                top: startsOnBottom ? '100%' : `${Math.random() * 100}%`,
                left: startsOnBottom ? `${Math.random() * 100}%` : '100%',
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${Math.random() * 2 + 1}s`,
            };
        });
    }, []);

    return (
        <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
            {stars.map(star => (
                <div
                    key={star.id}
                    className="star"
                    style={{
                        top: star.top,
                        left: star.left,
                        width: star.size,
                        height: star.size,
                        animationDelay: star.animationDelay,
                        animationDuration: star.animationDuration,
                    }}
                />
            ))}
            {meteors.map(meteor => (
                <div
                    key={`meteor-${meteor.id}`}
                    className="meteor"
                    style={{
                        top: meteor.top,
                        left: meteor.left,
                        animationDelay: meteor.animationDelay,
                        animationDuration: meteor.animationDuration,
                    }}
                />
            ))}
        </div>
    );
};

export default BackgroundAnimation;