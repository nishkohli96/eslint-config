import jsConfig from '@nish1896/eslint-flat-config/js';
import tsConfig from '@nish1896/eslint-flat-config/ts';
import jsxConfig from '@nish1896/eslint-flat-config/jsx';

export default [
	...jsConfig,
	...tsConfig,
	...jsxConfig,
	{
		files: ['**/*.{jsx,tsx}'],
		rules: {
			'@stylistic/jsx-max-props-per-line': [
				'warn',
				{ maximum: { single: 2, multi: 2 } }
			]
		}
	}
];