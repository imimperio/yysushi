import React from 'react';

export interface MenuProps {
  className?: string;
  items?: MenuItem[];
}

export interface MenuItem {
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

export default function Menu({ className, items = [] }: MenuProps) {
  return (
    <div className={className || 'bg-[rgba(255,255,255,0.96)] border border-[rgba(0,0,0,0.1)] border-solid overflow-clip py-[8px] relative rounded-[4px] w-[200px]'}>
      {items.map((item, index) => (
        <div
          key={index}
          className="content-stretch flex gap-[8px] items-center px-[8px] py-[6px] hover:bg-[rgba(0,0,0,0.06)] cursor-pointer"
          onClick={item.onClick}
        >
          {item.icon && <div className="relative shrink-0 size-[16px]">{item.icon}</div>}
          <div className="flex flex-col justify-center leading-[0] not-italic relative shrink-0 text-[#212121] text-[14px]">
            <p className="leading-[1.45]">{item.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
