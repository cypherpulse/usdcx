import { describe, it, expect } from 'vitest';
import { simnet } from 'clarinet-sdk';

describe('USDCx token tests', () => {
  it('should return correct token metadata', () => {
    const { accounts, contracts } = simnet.getAccounts();

    const deployer = accounts.get('deployer')!;

    // Test token metadata
    const nameResult = simnet.callReadOnlyFn('bradley-learn-usdcx', 'get-name', [], deployer);
    expect(nameResult.result).toBeOk('USDCxBradleyLearn');

    const symbolResult = simnet.callReadOnlyFn('bradley-learn-usdcx', 'get-symbol', [], deployer);
    expect(symbolResult.result).toBeOk('USDCxBL');

    const decimalsResult = simnet.callReadOnlyFn('bradley-learn-usdcx', 'get-decimals', [], deployer);
    expect(decimalsResult.result).toBeOk(6n);

    const supplyResult = simnet.callReadOnlyFn('bradley-learn-usdcx', 'get-total-supply', [], deployer);
    expect(supplyResult.result).toBeOk(0n);
  });

  it('should mint and transfer tokens', () => {
    const { accounts } = simnet.getAccounts();
    const deployer = accounts.get('deployer')!;
    const wallet1 = accounts.get('wallet_1')!;

    // Mint tokens
    const mintResult = simnet.callPublicFn('bradley-learn-usdcx', 'protocol-mint', [1000000n, deployer], deployer);
    expect(mintResult.result).toBeOk(true);

    // Check balance
    const balanceResult = simnet.callReadOnlyFn('bradley-learn-usdcx', 'get-balance', [deployer], deployer);
    expect(balanceResult.result).toBeOk(1000000n);

    // Transfer tokens
    const transferResult = simnet.callPublicFn('bradley-learn-usdcx', 'transfer', [500000n, deployer, wallet1, null], deployer);
    expect(transferResult.result).toBeOk(true);

    // Check balances after transfer
    const deployerBalance = simnet.callReadOnlyFn('bradley-learn-usdcx', 'get-balance', [deployer], deployer);
    expect(deployerBalance.result).toBeOk(500000n);

    const wallet1Balance = simnet.callReadOnlyFn('bradley-learn-usdcx', 'get-balance', [wallet1], deployer);
    expect(wallet1Balance.result).toBeOk(500000n);
  });
});

describe('USDCx bridge tests', () => {
  it('should burn tokens', () => {
    const { accounts } = simnet.getAccounts();
    const deployer = accounts.get('deployer')!;
    const wallet1 = accounts.get('wallet_1')!;

    // Mint tokens first
    const mintResult = simnet.callPublicFn('bradley-learn-usdcx', 'protocol-mint', [1000000n, wallet1], deployer);
    expect(mintResult.result).toBeOk(true);

    // Burn tokens
    const burnResult = simnet.callPublicFn('bradley-learn-usdcx-v1BL', 'burn', [500000n, 0n, new Uint8Array(32)], wallet1);
    expect(burnResult.result).toBeOk(true);

    // Check balance after burn
    const balanceResult = simnet.callReadOnlyFn('bradley-learn-usdcx', 'get-balance', [wallet1], deployer);
    expect(balanceResult.result).toBeOk(500000n);
  });
});