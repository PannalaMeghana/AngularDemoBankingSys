export interface Account {
  accNo: number;
  accName: string;
  accGender: 'M' | 'F';
  accType: 'SAVINGS' | 'CURRENT' | 'PF';
  accBalance: number;
  accIsActive: boolean;
}
