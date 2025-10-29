import { Component } from '@angular/core';
import {MenuItem} from './menu-item';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {MatIcon} from '@angular/material/icon';
import {MatList, MatListItem, MatListItemIcon} from '@angular/material/list';

@Component({
  selector: 'app-navigation-menu',
  imports: [
    RouterLink,
    MatIcon,
    MatList,
    MatListItem,
    MatListItemIcon,
    RouterLinkActive
  ],
  templateUrl: './navigation-menu.html',
  styleUrl: './navigation-menu.scss',
})
export class NavigationMenu {
  readonly menuItems: MenuItem[] = [
    {icon: 'space_dashboard', name: 'Dashboard', route: 'dashboard'},
    {icon: 'store', name: 'Workplaces', route: 'workplaces'},
    {icon: 'work', name: 'Requisitions', route: 'requisitions'},
    {icon: 'assignment_ind', name: 'Candidates', route: 'candidates'},
  ]
}
