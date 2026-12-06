import React from 'react';
import Icon from './Icon';
import { makeClassName } from '@/functions';

interface Props {
	show: boolean;
	onClear: () => void;
	className?: string;
	children: React.ReactNode;
}

const ClearInput: React.FC<Props> = ({ show, onClear, className, children }) => (
	<div className={makeClassName('clearable', className)}>
		{children}
		{show && (
			<button
				type="button"
				className="clear-input"
				onMouseDown={e => e.preventDefault()}
				onClick={onClear}
				title="Clear"
				aria-label="Clear"
			>
				<Icon name="x-circle-fill" />
			</button>
		)}
	</div>
);

export default ClearInput;
