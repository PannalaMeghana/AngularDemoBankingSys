import { Component,OnInit } from '@angular/core';
import { Account } from '../../models/account';
import { ServiceAccounts } from '../../services/service-accounts';
import { CommonModule } from '@angular/common';
import { GenderTitlePipe } from '../../pipes/gender-title-pipe';

@Component({
  selector: 'app-component-accounts',
  standalone: true,   
  imports: [CommonModule,GenderTitlePipe],
  templateUrl: './component-accounts.html',
  styleUrl: './component-accounts.css',
})
export class ComponentAccounts implements OnInit{
  accounts: Account[] = [];

  constructor(private accountService: ServiceAccounts) {}

  ngOnInit(): void {
    this.accounts = this.accountService.getAccounts();
  }

  calculateInterest(balance: number): number {
    return balance * 0.025;
  }

}
