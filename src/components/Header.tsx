import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';
import Link from '@/components/Link';
import Image from 'next/image';
import Icon from './Icon';
import { DISCORD_URL } from '@/consts/env';
import AuthMenu from './Account/AuthMenu';
import LicenceSwitcher from './LicenceSwitcher';
import {
	getLicence,
	isLicenceKey,
	licenceFromPath,
	LicenceKey,
	LicenceNavItem,
} from '@/consts/licences';

const STORAGE_KEY = 'licence';

const useLicence = (pathname: string): LicenceKey => {
	const matched = licenceFromPath(pathname);
	const [last, setLast] = useState<LicenceKey>('digimon');
	useEffect(() => {
		try {
			if (matched) {
				localStorage.setItem(STORAGE_KEY, matched);
				setLast(matched);
			} else {
				const stored = localStorage.getItem(STORAGE_KEY);
				if (isLicenceKey(stored)) setLast(stored);
			}
		} catch {}
	}, [matched]);
	return matched ?? last;
};

const isActive = (item: LicenceNavItem, path: string): boolean =>
	item.href === path || !!item.items?.some(sub => isActive(sub, path));

const NavLink: React.FC<{ item: LicenceNavItem; path: string }> = ({ item, path }) => (
	<Nav.Link as={Link} href={item.href!} active={item.href === path}>
		{item.label}
	</Nav.Link>
);

const Header: React.FC = () => {
	const { pathname, asPath } = useRouter();
	const path = asPath.split(/[?#]/)[0];
	const licence = getLicence(useLicence(pathname));
	const [expanded, setExpanded] = useState(false);

	useEffect(() => setExpanded(false), [path]);

	return (
		<header className="sticky-top">
			<Navbar
				bg="dark"
				variant="dark"
				expand={licence.expand}
				expanded={expanded}
				onToggle={setExpanded}
			>
				<Container fluid className="justify-content-start">
					<Navbar.Brand as={Link} href="/lines" className="header-logo">
						<Image
							src="/images/icon.png"
							alt="Digimon Lines"
							height="26"
							width="32"
							priority
						/>
					</Navbar.Brand>
					<LicenceSwitcher current={licence} />
					{licence.items.length > 0 && (
						<Navbar.Toggle
							aria-controls="licence-nav"
							className="btn btn-outline-primary"
						>
							<Icon className="fs-6" name={expanded ? 'x-lg' : 'list'} />{' '}
							Menu
						</Navbar.Toggle>
					)}
					<Navbar.Collapse
						id="licence-nav"
						className={`order-last order-${licence.expand}-0`}
					>
						<Nav className={`licence-nav d-none d-${licence.expand}-flex`}>
							{licence.items.map(item =>
								item.items ?
									<NavDropdown
										key={item.label}
										title={item.label}
										menuVariant="dark"
										active={isActive(item, path)}
									>
										{item.items.map(sub => (
											<NavDropdown.Item
												key={sub.href}
												as={Link}
												href={sub.href!}
												active={sub.href === path}
											>
												{sub.label}
											</NavDropdown.Item>
										))}
									</NavDropdown>
								:	<NavLink key={item.href} item={item} path={path} />
							)}
						</Nav>
						<div className={`licence-panel d-${licence.expand}-none`}>
							<Nav className="licence-panel-links">
								{licence.items
									.filter(item => !item.items)
									.map(item => (
										<NavLink
											key={item.href}
											item={item}
											path={path}
										/>
									))}
							</Nav>
							{licence.items
								.filter(item => item.items)
								.map(group => (
									<section
										key={group.label}
										className="licence-panel-group"
									>
										<h2 className="licence-panel-title">
											{group.label}
										</h2>
										<Nav className="licence-panel-links">
											{group.items!.map(sub => (
												<NavLink
													key={sub.href}
													item={sub}
													path={path}
												/>
											))}
										</Nav>
									</section>
								))}
						</div>
					</Navbar.Collapse>
					<div className="d-flex align-items-center gap-3 gap-max-xs-2 ms-auto">
						<AuthMenu />
						<Link
							className="btn btn-outline-primary text-nowrap"
							href={DISCORD_URL}
							target="_blank"
							rel="nofollow noopener noreferrer"
							title="discord"
						>
							<span className="d-none d-xxl-inline-block align-middle">
								Join us&nbsp;!
							</span>{' '}
							<Icon className="fs-6 align-middle" name="discord" />
						</Link>
					</div>
				</Container>
			</Navbar>
		</header>
	);
};
export default Header;
