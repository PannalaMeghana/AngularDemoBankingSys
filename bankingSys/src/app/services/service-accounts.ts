import { Injectable } from '@angular/core';
import { Account } from '../models/account';
import { Iaccounts } from './iaccounts';

@Injectable({
  providedIn: 'root',
})
export class ServiceAccounts implements Iaccounts {
  private accounts: Account[] = [
    { accNo: 101, accName: 'Ravi', accGender: 'M', accType: 'SAVINGS', accBalance: 50000, accIsActive: true },
    { accNo: 102, accName: 'Meena', accGender: 'F', accType: 'CURRENT', accBalance: 80000, accIsActive: false },
    { accNo: 103, accName: 'John', accGender: 'M', accType: 'PF', accBalance: 120000, accIsActive: true },
    { accNo: 104, accName: 'Anu', accGender: 'F', accType: 'SAVINGS', accBalance: 45000, accIsActive: true },
    { accNo: 105, accName: 'Kiran', accGender: 'M', accType: 'CURRENT', accBalance: 67000, accIsActive: false },
    { accNo: 106, accName: 'Divya', accGender: 'F', accType: 'PF', accBalance: 98000, accIsActive: true }
  ];

  getAccounts(): Account[] {
    return this.accounts;
  }
  
}
