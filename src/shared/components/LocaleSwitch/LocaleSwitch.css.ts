import { style } from '@vanilla-extract/css';

import { tablet, vars } from '@styles';

export const switcher = style({
	display: 'flex',
	alignItems: 'center',
	gap: 6,
	flexShrink: 0,
	fontFamily: vars.font.CeraCondensedCYBold,
	fontSize: 18,
	lineHeight: 1,
	letterSpacing: '0.04em',
});

const linkBase = {
	textDecoration: 'none',
	opacity: 0.72,
};

export const headerLink = style([
	{
		...linkBase,
		color: vars.color.brand,
	},
	tablet({
		color: vars.color.white,
	}),
]);

export const headerActive = style({
	opacity: 1,
	textDecoration: 'underline',
	textUnderlineOffset: '4px',
});

export const headerSep = style([
	{
		color: vars.color.brand,
		opacity: 0.72,
	},
	tablet({
		color: vars.color.white,
	}),
]);

export const menuLink = style({
	...linkBase,
	color: vars.color.white,
});

export const menuActive = style({
	opacity: 1,
	textDecoration: 'underline',
	textUnderlineOffset: '4px',
});

export const menuSep = style({
	color: vars.color.white,
	opacity: 0.72,
});
