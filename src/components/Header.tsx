import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="w-full max-w-4xl text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-green-500">
                AI Medical Bill Auditor
            </h1>
            <p className="mt-4 text-lg text-text-secondary">
                Reducing billing errors with the power of AI.
            </p>
        </header>
    );
};
