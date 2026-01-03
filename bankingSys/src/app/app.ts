import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ComponentAccounts } from './components/component-accounts/component-accounts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,ComponentAccounts],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('bankingSys');
}
