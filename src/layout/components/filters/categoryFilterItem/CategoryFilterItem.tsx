import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import styles from './categoryFilterItem.module.scss';

interface CategoryFilterItemProps {
  label: string;
  to: string;
}

export function CategoryFilterItem({ label, to }: CategoryFilterItemProps) {
  return (
    <div>
      <NavLink className={({ isActive }) => clsx(isActive ? styles.active : styles.navLink)} to={to}>
        {label}
      </NavLink>
    </div>
  );
}
