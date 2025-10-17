export interface MenuList {
  name: string;
  label: string;
  children?: MenuItem[];
  isExpand: boolean | '';
  link?: string;
}

export interface MenuItem {
  name: string;
  label: string;
  slogan?: string;
  link?: string;
}

export interface footerList {
  label: string;
  children: footerItem[]
}

export interface footerItem {
  name: string;
  label: string;
  link: string
}