export interface SidebarSection {
  id: string;
  label: string;
  description: string;
  route: string;
}

export interface SidebarConfig {
  title: string;
  sections: SidebarSection[];
}

export interface SidebarResponse {
  data: SidebarConfig;
}
