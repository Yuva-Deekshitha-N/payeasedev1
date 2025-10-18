import { randomBytes } from 'crypto';

export function generateApiKey(): string {
  return randomBytes(32).toString('hex');
}

export function generateMockContractAddress(): string {
  return '0x' + randomBytes(20).toString('hex');
}

export function generateMockPrivateKey(): string {
  return randomBytes(32).toString('hex');
}

export function generateMockWalletAddress(): string {
  return '0x' + randomBytes(20).toString('hex');
}