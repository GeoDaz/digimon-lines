import React from 'react';
import DropdownMenu from './DropdownMenu';
import Link from './Link';
import { Licence, LICENCES } from '@/consts/licences';

const LicenceSwitcher: React.FC<{ current: Licence }> = ({ current }) => (
	<DropdownMenu
		className="licence-switcher"
		toggle={{
			title: 'Change licence',
			content: (
				<>
					<current.Svg className="svg-icon" role="img" aria-hidden />
					<span className="d-none d-sm-inline">{current.label}</span>
				</>
			),
		}}
		header={{ content: 'Licences' }}
		items={LICENCES.map(licence => ({
			as: licence.external ? 'a' : Link,
			href: licence.href,
			active: licence.key === current.key,
			className: 'licence-switcher-item',
			content: (
				<>
					<licence.Svg className="svg-icon" role="img" aria-hidden />
					<span>{licence.label}</span>
				</>
			),
		}))}
	/>
);

export default LicenceSwitcher;
