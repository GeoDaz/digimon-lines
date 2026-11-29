import React, { useRef, useState } from 'react';
import Icon from './Icon';
import Dropdown, { DropdownProps } from 'react-bootstrap/Dropdown';
import { DropdownItemProps } from 'react-bootstrap/DropdownItem';
import { DropdownToggleProps } from 'react-bootstrap/DropdownToggle';
import { DropdownHeaderProps } from 'react-bootstrap/DropdownHeader';

// `content` est typé `string` par Bootstrap (l'attribut HTML du même nom). On le
// remplace par un ReactNode pour pouvoir mettre une icône dans un item, et on le
// retire du spread pour qu'il n'atterrisse pas sur le DOM.
interface DropdownMenuItemProps extends Omit<DropdownItemProps, 'content'> {
	target?: string;
	content?: React.ReactNode;
	items?: DropdownMenuItemProps[];
}

interface DropdownMenuToggleProps extends Omit<DropdownToggleProps, 'content'> {
	content?: React.ReactNode;
}

interface DropdownMenuHeaderProps extends Omit<DropdownHeaderProps, 'content'> {
	content?: React.ReactNode;
}

// `children` vient de DropdownProps mais est fourni ici par `toggle` et `items`.
interface DropdownMenuProps extends Omit<
	DropdownProps,
	'toggle' | 'header' | 'items' | 'children'
> {
	toggle: DropdownMenuToggleProps;
	header?: DropdownMenuHeaderProps;
	items: DropdownMenuItemProps[];
}

const DropdownMenu = ({ toggle, header, items, ...props }: DropdownMenuProps) => {
	const { content: toggleContent, ...toggleProps } = toggle;
	const { content: headerContent, ...headerProps } = header ?? {};
	const [openGroup, setOpenGroup] = useState<number | null>(null);
	const pointerType = useRef('mouse');
	return (
		<Dropdown
			{...props}
			autoClose={items.some(item => item.items) ? 'outside' : true}
			onToggle={(show, meta) => {
				if (!show) setOpenGroup(null);
				props.onToggle?.(show, meta);
			}}
			data-bs-theme="dark"
		>
			<Dropdown.Toggle {...toggleProps}>{toggleContent}</Dropdown.Toggle>
			<Dropdown.Menu renderOnMount>
				{headerContent != null && (
					<>
						<Dropdown.Header {...headerProps}>
							{headerContent}
						</Dropdown.Header>
						<Dropdown.Divider className={headerProps.className} />
					</>
				)}
				{items.map(({ content, items: subItems, ...item }, i) =>
					subItems ? (
						<div
							key={i}
							className="dropdown-submenu"
							onPointerEnter={event => {
								if (event.pointerType === 'mouse') setOpenGroup(i);
							}}
							onPointerLeave={event => {
								if (event.pointerType === 'mouse') setOpenGroup(null);
							}}
						>
							<button
								type="button"
								className="dropdown-item dropdown-submenu-toggle"
								aria-expanded={openGroup === i}
								onPointerDown={event => {
									pointerType.current = event.pointerType;
								}}
								onClick={event => {
									event.stopPropagation();
									setOpenGroup(prev =>
										prev === i && pointerType.current !== 'mouse'
											? null
											: i
									);
								}}
							>
								{content}
								<Icon name="chevron-right" />
							</button>
							{openGroup === i && (
								<div className="dropdown-menu show dropdown-submenu-menu">
									{subItems.map(
										(
											{
												content: subContent,
												items: _items,
												...subItem
											},
											j
										) => (
											<Dropdown.Item key={j} {...subItem}>
												{subContent}
											</Dropdown.Item>
										)
									)}
								</div>
							)}
						</div>
					) : (
						<Dropdown.Item key={i} {...item}>
							{content}
						</Dropdown.Item>
					)
				)}
			</Dropdown.Menu>
		</Dropdown>
	);
};

export default DropdownMenu;
