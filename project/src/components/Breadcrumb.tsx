import React from 'react';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
  active?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="py-4">
      <ol className="flex items-center gap-1">
        {items.map((item, index) => (
          <React.Fragment key={index}>
            <li className={`${item.active ? 'text-blue-600 font-medium' : 'text-gray-600'}`}>
              {item.href ? (
                <a href={item.href} className="hover:underline">{item.label}</a>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
            {index < items.length - 1 && (
              <li>
                <ChevronRight size={16} className="text-gray-400" />
              </li>
            )}
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;