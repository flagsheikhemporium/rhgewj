// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { describeChainModule } from '@anywalletkit/conformance'
import { WalletManagerSolana, type WalletAccountSolana } from '../src/index.js'

describeChainModule('wallet-solana', {
  chain: 'solana',
  create: (seed) => new WalletManagerSolana(seed),
  fromSigner: (signer) => new WalletManagerSolana(signer),
  curve: 'ed25519',
  publicKeyOf: async (a) => (a as WalletAccountSolana).publicKey,
})
