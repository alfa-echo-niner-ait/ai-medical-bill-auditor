import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="text-center pt-4 pb-3 text-dark-gray text-sm mt-auto">
				<p>
					&copy; {new Date().getFullYear()} AI Medical Bill Auditor, A Project
					by <b>Emon</b>
				</p>
				<p>
					<a href="https://github.com/alfa-echo-niner-ait/" className="no-underline text-blue-400 font-bold" target="_blank">
						github.com/alfa-echo-niner-ait
					</a>
				</p>
			</footer>
    );
};