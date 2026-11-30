import { RefObject, useLayoutEffect, useState } from 'react';

const FIXED =
	':scope > .header-logo, :scope > .licence-switcher, :scope > .header-actions';

const outerWidth = (element: HTMLElement): number => {
	const style = getComputedStyle(element);
	return (
		element.getBoundingClientRect().width +
		(element.classList.contains('header-actions') ? 0 : parseFloat(style.marginRight))
	);
};

const useCompactNav = (
	containerRef: RefObject<HTMLElement | null>,
	measureRef: RefObject<HTMLElement | null>,
	key: string
): boolean | null => {
	const [compact, setCompact] = useState<boolean | null>(null);

	useLayoutEffect(() => {
		const container = containerRef.current;
		const measure = measureRef.current;
		if (!container || !measure) return;
		const fixed = Array.from(container.querySelectorAll<HTMLElement>(FIXED));
		const update = () => {
			const style = getComputedStyle(container);
			const available =
				container.clientWidth -
				parseFloat(style.paddingLeft) -
				parseFloat(style.paddingRight);
			const gap = parseFloat(style.columnGap) || 0;
			const needed = fixed.reduce(
				(sum, element) => sum + outerWidth(element) + gap,
				measure.getBoundingClientRect().width
			);
			setCompact(Math.ceil(needed) > available);
		};
		update();
		const observer = new ResizeObserver(update);
		[container, measure, ...fixed].forEach(element => observer.observe(element));
		return () => observer.disconnect();
	}, [containerRef, measureRef, key]);

	return compact;
};

export default useCompactNav;
