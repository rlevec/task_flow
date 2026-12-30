export interface SidebarSection {
  id: string;
  label: string;
  route: string;
  description: string;
}

export interface SidebarConfig {
  title: string;
  sections: SidebarSection[];
}
